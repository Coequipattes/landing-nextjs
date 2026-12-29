import { Button } from "@coequipattes/ui/components/button";
import { Phone } from "lucide-react";
import { useEffect, useState } from "react";
import { PHONE } from "@/content/contact-info";

// Visible une fois le premier écran passé, masquée dès que le formulaire de
// contact apparaît pour ne jamais recouvrir ses champs.
export function MobileCtaBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => {
      const contact = document.getElementById("contact");
      const beforeContact =
        contact !== null &&
        contact.getBoundingClientRect().top > window.innerHeight;
      setVisible(window.scrollY > window.innerHeight * 0.7 && beforeContact);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div
      inert={!visible}
      className={`fixed inset-x-0 bottom-0 z-40 flex gap-3 border-t border-border bg-background/95 px-4 pt-3 pb-[calc(0.875rem+env(safe-area-inset-bottom))] backdrop-blur-sm transition-opacity duration-200 md:hidden ${
        visible ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
    >
      <Button asChild variant="outline" className="flex-1 bg-background px-4">
        <a href={PHONE.href}>
          <Phone aria-hidden="true" />
          Appeler
        </a>
      </Button>
      <Button asChild className="flex-1 px-4">
        <a href="#contact">Réserver</a>
      </Button>
    </div>
  );
}
