import { useEffect, useState } from "react";
import { ArrowDown } from "lucide-react";
import { Button } from "@coequipattes/ui/components/button";
import { MediaFrame } from "@coequipattes/ui/components/media-frame";
import { TrustLine } from "./trust-line";

const ScrollArrow = () => (
  <div className="flex items-center justify-center w-10 h-10 rounded-full border border-primary/30 bg-background/60 backdrop-blur-sm">
    <ArrowDown
      className="w-5 h-5 text-primary/70"
      strokeWidth={1.8}
      aria-hidden="true"
    />
  </div>
);

const animals = [
  { hash: "services-chien", label: "Mon chien" },
  { hash: "services-chat", label: "Mon chat" },
  { hash: "services-cheval", label: "Mon cheval" },
];

function HeroActions({ className }: { className?: string }) {
  return (
    <div className={className}>
      <div className="flex flex-wrap gap-3 md:gap-4 justify-center lg:justify-start">
        <Button asChild size="lg" className="px-5 sm:px-9">
          <a href="#contact">Prendre contact</a>
        </Button>
        <Button asChild variant="outline" size="lg" className="px-5 sm:px-9">
          <a href="#services">Voir mes services</a>
        </Button>
      </div>
      <nav
        aria-label="Services par animal"
        className="mt-4 flex flex-wrap justify-center gap-x-5 lg:justify-start"
      >
        {animals.map((a) => (
          <a
            key={a.hash}
            href={`#${a.hash}`}
            className="inline-flex min-h-11 items-center gap-1 text-[0.95rem] font-semibold text-primary underline-offset-4 hover:underline"
          >
            {a.label}
            <ArrowDown className="size-4" aria-hidden="true" />
          </a>
        ))}
      </nav>
      <TrustLine
        className="mt-3 justify-center lg:justify-start"
        reviewsHref="#temoignages"
        facts={["Vannes et alentours"]}
      />
    </div>
  );
}

export function Hero() {
  const [arrowVisible, setArrowVisible] = useState(true);

  useEffect(() => {
    const onScroll = () => {
      setArrowVisible(window.scrollY < 60);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      id="about"
      className="relative overflow-hidden lg:min-h-[100svh] lg:flex lg:items-center"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_80%,var(--blush)_0%,transparent_55%),radial-gradient(ellipse_at_85%_15%,var(--blush)_0%,transparent_50%),var(--background)]"
      />

      <div className="relative z-10 w-full max-w-[1200px] mx-auto px-6 lg:px-16">
        <div className="lg:grid lg:grid-cols-12 lg:gap-16 lg:items-center lg:pt-[100px] lg:pb-16">
          {/* Colonne image — mobile : image, h1 et actions dès le premier écran */}
          <div className="lg:col-span-5 lg:order-2 animate-[fadeInUp_0.9s_var(--transition)]">
            <div className="relative flex flex-col items-center gap-5 pt-[104px] pb-14 lg:block lg:pt-0 lg:pb-0 lg:gap-0">
              <div className="w-full max-w-[190px] sm:max-w-[300px] lg:max-w-none">
                <MediaFrame
                  ratio="4/5"
                  framed
                  focus="center 20%"
                  className="rounded-3xl"
                >
                  <img
                    src="/uploads/manon.jpg"
                    alt="Manon, fondatrice de Co'équi'pattes, monitrice d'équitation et pet sitter à Vannes"
                    width={1000}
                    height={1501}
                    loading="eager"
                    fetchPriority="high"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </MediaFrame>
              </div>

              {/* H1 — mobile uniquement */}
              <div className="text-center lg:hidden">
                <p className="font-accent text-primary text-2xl mb-2">
                  Bonjour, je suis
                </p>
                <h1 className="font-display leading-[1.05]">
                  <span className="block text-primary text-5xl">Manon</span>
                  <span className="block text-foreground text-xl font-normal mt-3 leading-snug">
                    Votre partenaire équestre et animalier
                    <br /> dans la région Vannetaise
                  </span>
                </h1>
                <HeroActions className="mt-7" />
              </div>
            </div>
          </div>

          {/* Colonne texte */}
          <div className="lg:col-span-7 lg:order-1 text-center lg:text-left pb-16 lg:pb-0 animate-[fadeInUp_1.1s_var(--transition)]">
            {/* H1 — desktop uniquement */}
            <div className="hidden lg:block mb-7">
              <p className="font-accent text-primary text-3xl mb-3">
                Bonjour, je suis
              </p>
              <p className="font-display leading-[1.05] mb-6">
                <span className="block text-primary text-7xl lg:text-[5.5rem]">
                  Manon
                </span>
                <span className="block text-foreground text-2xl lg:text-[1.75rem] font-normal mt-4 leading-snug">
                  Votre partenaire équestre et animalier
                  <br /> dans la région Vannetaise
                </span>
              </p>
            </div>

            <div className="max-w-[600px] mx-auto lg:mx-0 lg:mb-7">
              <h2 className="font-display text-xl md:text-2xl text-primary mb-4 md:mb-5 lg:mb-4">
                Une approche douce, humaine et passionnée
              </h2>
              <p className="text-base md:text-[1.05rem] text-foreground/90 leading-[1.8] mb-4 text-justify lg:text-left hyphens-auto">
                Pour vos animaux de compagnie, je deviens votre{" "}
                <strong className="text-primary font-semibold">
                  relais de confiance
                </strong>
                , que ce soit pour une visite à domicile, une balade, une garde
                à domicile ou une pension privative pour chat. Leurs habitudes,
                petites manies, ce qui les rassure ou les anime : j&apos;y fais
                autant attention que vous. Pas une gardienne de passage&nbsp;:{" "}
                <strong className="text-primary font-semibold">
                  quelqu&apos;un qui prend soin d&apos;eux comme si c&apos;était
                  les siens.
                </strong>
              </p>
              <p className="text-base md:text-[1.05rem] text-foreground/90 leading-[1.8] text-justify lg:text-left hyphens-auto">
                Côté équitation, j&apos;accompagne cavaliers et cavalières de
                tous niveaux dans une approche{" "}
                <strong className="text-primary font-semibold">
                  respectueuse du cheval
                </strong>
                , fondée sur l&apos;écoute, la douceur et le plaisir de
                progresser ensemble,{" "}
                <strong className="text-primary font-semibold">
                  à votre rythme
                </strong>
                .
              </p>
            </div>

            <HeroActions className="hidden lg:block" />
          </div>
        </div>
      </div>

      {/* Scroll indicator — desktop uniquement, ancré en bas de la section */}
      <div
        aria-hidden="true"
        className={`absolute bottom-4 left-1/2 -translate-x-1/2 hidden lg:block animate-bounce transition-opacity duration-500 ${arrowVisible ? "opacity-100" : "opacity-0 pointer-events-none"}`}
      >
        <ScrollArrow />
      </div>
    </section>
  );
}
