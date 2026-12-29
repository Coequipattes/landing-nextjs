// Injecté tel quel dans le <head> (cf. _public.tsx) : `pagereveal` part avant
// le premier affichage, donc avant l'hydratation de React.
(() => {
  // Le routeur rétablit le défilement pendant le chargement. En défilement doux,
  // la page glisserait depuis le haut au milieu de la transition.
  const instantScroll = new CSSStyleSheet();
  instantScroll.replaceSync("html { scroll-behavior: auto !important }");
  document.adoptedStyleSheets.push(instantScroll);
  addEventListener("load", () => {
    document.adoptedStyleSheets = document.adoptedStyleSheets.filter(
      (sheet) => sheet !== instantScroll,
    );
  });

  let clicked = null;
  const isVisible = (el) => {
    const { top, bottom } = el.getBoundingClientRect();
    return bottom > 0 && top < innerHeight;
  };

  // Un même service peut avoir plusieurs cartes : on préfère celle du clic.
  const findCard = (url) => {
    const { pathname } = new URL(url);
    if (pathname === location.pathname) return;
    const cards = [
      ...document.querySelectorAll("[data-transition-card]"),
    ].filter(
      (card) => card.dataset.transitionCard === pathname && isVisible(card),
    );
    return cards.includes(clicked) ? clicked : cards[0];
  };

  // Un seul élément porte le nom "service-photo" : la photo si elle est à
  // l'écran, sinon la carte qui mène à l'autre page.
  const prepare = (transition, otherUrl) => {
    if (!transition) return;
    const named = [];
    const setName = (el, name) => {
      el.style.viewTransitionName = name;
      named.push(el);
    };
    const photo = document.querySelector("[data-transition-photo]");
    if (!photo || !isVisible(photo)) {
      if (photo) setName(photo, "none");
      const card = otherUrl && findCard(otherUrl);
      if (card) setName(card, "service-photo");
    }
    const reset = () => {
      for (const el of named) el.style.viewTransitionName = "";
    };
    transition.finished.then(reset, reset);
  };

  addEventListener(
    "click",
    (e) => {
      clicked = e.target.closest?.("[data-transition-card]") ?? null;
    },
    true,
  );
  addEventListener("pageswap", (e) =>
    prepare(e.viewTransition, e.activation?.entry?.url),
  );
  addEventListener("pagereveal", (e) =>
    prepare(e.viewTransition, window.navigation?.activation?.from?.url),
  );
})();
