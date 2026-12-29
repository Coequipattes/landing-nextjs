// Injecté tel quel dans le <head> (cf. _public.tsx) : `pagereveal` part avant
// le premier affichage, donc avant l'hydratation de React.
(() => {
  // Le routeur rétablit le défilement pendant le chargement. En défilement doux,
  // la page glisserait depuis le haut au milieu de la transition.
  const instantScroll = new CSSStyleSheet();
  instantScroll.replaceSync("html { scroll-behavior: auto !important }");
  const setInstantScroll = (on) => {
    const others = document.adoptedStyleSheets.filter(
      (sheet) => sheet !== instantScroll,
    );
    document.adoptedStyleSheets = on ? [...others, instantScroll] : others;
  };
  setInstantScroll(true);
  addEventListener("load", () => setInstantScroll(false));

  // Au retour arrière, Safari ressort la page de son cache défilée tout en haut,
  // puis la redescend : on la replace avant le premier affichage.
  let leftAt = null;
  addEventListener("pageshow", (e) => {
    if (e.persisted) setTimeout(() => setInstantScroll(false), 500);
  });

  // Un clic sur une ancre (`#contact`) crée une entrée d'historique sans la clé
  // sous laquelle le routeur range le défilement : au retour, il ne la retrouvait
  // pas et renvoyait à l'ancre. On la pose avant qu'il ne lise l'entrée, par le
  // prototype car il surveille `history.replaceState`.
  addEventListener("popstate", () => {
    if (history.state) return;
    const key = Math.random().toString(36).slice(2, 9);
    History.prototype.replaceState.call(
      history,
      { __TSR_index: 0, __TSR_key: key, key },
      "",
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
    // Une transition interrompue rejette aussi `ready` : sans conséquence.
    transition.ready.catch(() => {});
  };

  addEventListener(
    "click",
    (e) => {
      clicked = e.target.closest?.("[data-transition-card]") ?? null;
    },
    true,
  );
  addEventListener("pageswap", (e) => {
    leftAt = scrollY;
    setInstantScroll(true);
    prepare(e.viewTransition, e.activation?.entry?.url);
  });
  addEventListener("pagereveal", (e) => {
    if (leftAt !== null) scrollTo(0, leftAt);
    prepare(e.viewTransition, window.navigation?.activation?.from?.url);
  });
})();
