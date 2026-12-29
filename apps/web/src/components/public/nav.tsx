import { Button } from "@coequipattes/ui/components/button";
import { Link, useLocation } from "@tanstack/react-router";
import { ChevronDown, Phone } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { PHONE } from "@/content/contact-info";
import { serviceLinks } from "@/content/service-links";

const links = [
  { hash: "about", label: "Qui suis-je" },
  { hash: "galerie", label: "Galerie" },
  { hash: "temoignages", label: "Témoignages" },
];

const animals = [...new Set(serviceLinks.map((s) => s.animal))];

function ServiceGroups({
  pathname,
  onNavigate,
}: {
  pathname: string;
  onNavigate: () => void;
}) {
  return animals.map((animal) => (
    <div key={animal}>
      <p className="mb-1 text-[0.75rem] font-semibold uppercase tracking-[2px] text-primary">
        {animal}
      </p>
      <ul>
        {serviceLinks
          .filter((s) => s.animal === animal)
          .map((s) => (
            <li key={s.slug}>
              <a
                href={`/${s.slug}`}
                onClick={onNavigate}
                aria-current={pathname === `/${s.slug}` ? "page" : undefined}
                className="flex min-h-11 items-center font-medium text-foreground transition-colors hover:text-primary aria-[current=page]:text-primary md:min-h-9 md:text-[0.95rem]"
              >
                {s.label}
              </a>
            </li>
          ))}
      </ul>
    </div>
  ));
}

function ServicesMenu({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLLIElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <li
      ref={rootRef}
      className="relative"
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget))
          setOpen(false);
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="services-menu"
        onClick={() => setOpen((v) => !v)}
        className="flex cursor-pointer items-center gap-1 text-[0.88rem] font-medium uppercase tracking-[0.5px] text-foreground transition-colors duration-200 hover:text-primary"
      >
        Services
        <ChevronDown className="size-4" aria-hidden="true" />
      </button>
      <div
        id="services-menu"
        hidden={!open}
        className="absolute left-1/2 top-[calc(100%+1.75rem)] w-[30rem] -translate-x-1/2 rounded-2xl border border-border bg-card p-6 shadow-[0_20px_44px_-22px_rgba(58,46,38,0.35)]"
      >
        <div className="grid grid-cols-2 gap-x-8 gap-y-5">
          <ServiceGroups
            pathname={pathname}
            onNavigate={() => setOpen(false)}
          />
        </div>
        <a
          href="/#services"
          onClick={() => setOpen(false)}
          className="mt-5 block border-t border-border pt-4 text-[0.95rem] font-semibold text-primary underline-offset-4 hover:underline"
        >
          Comparer tous les services et tarifs
        </a>
      </div>
    </li>
  );
}

function scrollToSection(hash: string) {
  const el = document.getElementById(hash);
  if (!el) return;
  const navHeight = 80;
  const top = el.getBoundingClientRect().top + window.scrollY - navHeight;
  window.scrollTo({ top, behavior: "smooth" });
}

export function Nav() {
  const pathname = useLocation({ select: (l) => l.pathname });
  const isHome = pathname === "/";
  const hrefFor = (hash: string) => (isHome ? `#${hash}` : `/#${hash}`);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <nav
      className={`fixed top-0 w-full z-50 border-b border-border backdrop-blur-[20px] transition-all duration-400 ${
        scrolled
          ? "bg-background/95 shadow-[0_4px_30px_rgba(58,46,38,0.08)]"
          : "bg-background/80"
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-6 flex items-center justify-between h-[72px]">
        <Link
          to="/"
          className="font-display text-[1.4rem] font-bold text-primary tracking-[0.5px]"
        >
          Co'équi'pattes
        </Link>

        <ul className="hidden md:flex items-center gap-5 lg:gap-8 list-none">
          <ServicesMenu pathname={pathname} />
          {links.map((link) => (
            <li key={link.hash}>
              {isHome ? (
                <a
                  href={`#${link.hash}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(link.hash);
                  }}
                  className="text-foreground text-[0.88rem] font-medium tracking-[0.5px] uppercase relative hover:text-primary transition-colors duration-300 after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[2px] after:bg-primary after:transition-[width] after:duration-300 hover:after:w-full"
                >
                  {link.label}
                </a>
              ) : (
                <a
                  href={hrefFor(link.hash)}
                  className="text-foreground text-[0.88rem] font-medium tracking-[0.5px] uppercase relative hover:text-primary transition-colors duration-300 after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[2px] after:bg-primary after:transition-[width] after:duration-300 hover:after:w-full"
                >
                  {link.label}
                </a>
              )}
            </li>
          ))}
          <li>
            <Button asChild size="sm">
              <a href="#contact">Réserver</a>
            </Button>
          </li>
        </ul>

        {/* Mobile hamburger */}
        <button
          type="button"
          className="flex md:hidden flex-col gap-[5px] cursor-pointer z-[1001] p-3 -mr-3 touch-manipulation select-none"
          onClick={() => setMenuOpen((v) => !v)}
          onTouchEnd={(e) => {
            e.preventDefault();
            setMenuOpen((v) => !v);
          }}
          aria-label="Menu"
          aria-expanded={menuOpen}
        >
          <span
            className={`w-7 h-[2px] bg-foreground transition-all duration-300 pointer-events-none origin-center ${
              menuOpen ? "rotate-45 translate-y-[7px]" : ""
            }`}
          />
          <span
            className={`w-7 h-[2px] bg-foreground transition-all duration-300 pointer-events-none ${
              menuOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`w-7 h-[2px] bg-foreground transition-all duration-300 pointer-events-none origin-center ${
              menuOpen ? "-rotate-45 -translate-y-[7px]" : ""
            }`}
          />
        </button>

        {/* Mobile menu */}
        <div
          className={`md:hidden fixed top-[72px] left-0 w-full h-[calc(100dvh-72px)] overflow-y-auto overscroll-contain bg-background transition-[opacity,visibility] duration-200 z-50 ${
            menuOpen
              ? "visible opacity-100 pointer-events-auto"
              : "invisible opacity-0 pointer-events-none"
          }`}
        >
          <div className="flex min-h-full flex-col gap-5 px-6 py-6">
            <ServiceGroups
              pathname={pathname}
              onNavigate={() => setMenuOpen(false)}
            />
            <ul className="flex flex-wrap gap-x-6 border-t border-border pt-3">
              {links.map((link) => (
                <li key={link.hash}>
                  <a
                    href={hrefFor(link.hash)}
                    onClick={(e) => {
                      setMenuOpen(false);
                      if (!isHome) return;
                      e.preventDefault();
                      setTimeout(() => scrollToSection(link.hash), 220);
                    }}
                    className="flex min-h-11 items-center text-muted-foreground transition-colors hover:text-primary"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-auto flex gap-3 pb-2">
              <Button
                asChild
                variant="outline"
                size="lg"
                className="flex-1 px-4"
              >
                <a href={PHONE.href}>
                  <Phone aria-hidden="true" />
                  Appeler
                </a>
              </Button>
              <Button asChild size="lg" className="flex-1 px-4">
                <a href="#contact" onClick={() => setMenuOpen(false)}>
                  Réserver
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
