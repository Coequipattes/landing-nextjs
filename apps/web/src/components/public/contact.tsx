import { Button } from "@coequipattes/ui/components/button";
import { InfoCard } from "@coequipattes/ui/components/info-card";
import { Input } from "@coequipattes/ui/components/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@coequipattes/ui/components/select";
import { Textarea } from "@coequipattes/ui/components/textarea";
import { Mail, MapPin, Phone, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { PHONE } from "@/content/contact-info";
import { contactTopics, getServiceLink } from "@/content/service-links";
import { track } from "@/lib/analytics";
import { onContactRequest } from "@/lib/contact-request";
import { env } from "@/lib/env";
import { SectionHeader } from "./section-header";

const nextSteps = [
  "On échange sur votre besoin, votre animal et ses habitudes.",
  "Je vous propose un tarif clair, adapté à votre situation.",
  "On se rencontre avant la première prestation.",
];

// 16px sur mobile : en dessous, iOS zoome sur la page à chaque champ.
const fieldText = "text-base md:text-sm";

function FieldLabel({
  htmlFor,
  hint,
  children,
}: {
  htmlFor: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <label
      htmlFor={htmlFor}
      className="block text-foreground text-sm font-medium mb-2"
    >
      {children}
      {hint && (
        <span className="font-normal text-muted-foreground"> ({hint})</span>
      )}
    </label>
  );
}

export function Contact({ serviceSlug }: { serviceSlug?: string }) {
  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");
  const [topic, setTopic] = useState(getServiceLink(serviceSlug)?.label ?? "");
  const [offer, setOffer] = useState("");
  const successRef = useRef<HTMLDivElement>(null);

  useEffect(
    () =>
      onContactRequest((request) => {
        setTopic(request.topic);
        setOffer(request.offer);
        setStatus((s) => (s === "success" ? "idle" : s));
      }),
    [],
  );

  useEffect(() => {
    if (status !== "success") return;
    successRef.current?.focus({ preventScroll: true });
    successRef.current?.scrollIntoView({ block: "center" });
  }, [status]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");

    const data = new FormData(e.currentTarget);
    const subject = [topic, offer].filter(Boolean).join(" - ");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          phone: data.get("phone"),
          subject,
          message: data.get("message"),
        }),
      });
      if (!res.ok) throw new Error("Erreur");

      setStatus("success");
      setOffer("");
      track("contact_form_submit", { result: "success", subject });
    } catch {
      setStatus("error");
      track("contact_form_submit", { result: "error" });
    }
  }

  return (
    <section
      id="contact"
      className="py-16 md:py-25 px-6 relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[radial-gradient(ellipse,var(--blush)_0%,transparent_70%)] opacity-50 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[radial-gradient(ellipse,var(--blush)_0%,transparent_70%)] opacity-40 pointer-events-none" />
      <div className="relative max-w-[1200px] mx-auto">
        <SectionHeader
          label="Réservation & Contact"
          title="Prenez rendez-vous ou posez vos questions"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 max-w-[1000px] mx-auto">
          {/* Contact info : après le formulaire sur mobile */}
          <div className="order-2 space-y-4 lg:order-1">
            <InfoCard
              icon={<Mail strokeWidth={1.6} aria-hidden="true" />}
              label="Email"
              value={env.contactEmail}
              href={`mailto:${env.contactEmail}`}
            />
            <InfoCard
              icon={<Phone strokeWidth={1.6} aria-hidden="true" />}
              label="Téléphone"
              value={PHONE.display}
              href={PHONE.href}
            />
            <InfoCard
              icon={<MapPin strokeWidth={1.6} aria-hidden="true" />}
              label="Localisation"
              value="Vannes (56)"
            />
            <div className="pt-2">
              <h3 className="text-lg font-semibold text-foreground mb-4">
                Et après votre message ?
              </h3>
              <ol className="space-y-3">
                {nextSteps.map((step, i) => (
                  <li key={step} className="flex gap-3 text-muted-foreground">
                    <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-blush text-sm font-semibold text-primary">
                      {i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Form */}
          <div className="order-1 lg:order-2">
            {status === "success" ? (
              <div
                ref={successRef}
                tabIndex={-1}
                className="rounded-2xl border border-green-300 bg-green-50 p-6 text-green-800 outline-none md:p-8"
              >
                <p className="text-lg font-semibold">
                  Merci, votre message est bien envoyé.
                </p>
                <p className="mt-2 leading-[1.7]">
                  Je vous réponds dès que possible. Si c'est urgent, appelez-moi
                  au{" "}
                  <a
                    href={PHONE.href}
                    className="whitespace-nowrap font-semibold underline underline-offset-4"
                  >
                    {PHONE.display}
                  </a>
                  .
                </p>
                <Button
                  type="button"
                  variant="outline"
                  className="mt-6"
                  onClick={() => setStatus("idle")}
                >
                  Envoyer un autre message
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <FieldLabel htmlFor="contact-subject">
                    Votre besoin
                  </FieldLabel>
                  <Select
                    value={topic}
                    onValueChange={(value) => {
                      setTopic(value);
                      setOffer("");
                    }}
                  >
                    <SelectTrigger
                      id="contact-subject"
                      className={`w-full data-[size=default]:h-11 ${fieldText}`}
                    >
                      <SelectValue placeholder="Choisissez un service" />
                    </SelectTrigger>
                    <SelectContent>
                      {contactTopics.map((option) => (
                        <SelectItem key={option} value={option}>
                          {option}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {offer && (
                    <p className="mt-3 inline-flex items-center gap-1 rounded-full bg-blush pl-4 text-sm text-foreground">
                      Votre choix : {offer}
                      <button
                        type="button"
                        onClick={() => setOffer("")}
                        aria-label={`Retirer le choix ${offer}`}
                        className="flex size-9 cursor-pointer items-center justify-center rounded-full text-muted-foreground transition-colors hover:text-foreground"
                      >
                        <X className="size-4" aria-hidden="true" />
                      </button>
                    </p>
                  )}
                </div>

                <div>
                  <FieldLabel htmlFor="contact-name">Nom complet</FieldLabel>
                  <Input
                    id="contact-name"
                    type="text"
                    name="name"
                    autoComplete="name"
                    required
                    placeholder="Votre nom et prénom"
                    className={fieldText}
                  />
                </div>

                <div>
                  <FieldLabel htmlFor="contact-email">Email</FieldLabel>
                  <Input
                    id="contact-email"
                    type="email"
                    name="email"
                    autoComplete="email"
                    required
                    placeholder="vous@exemple.com"
                    className={fieldText}
                  />
                </div>

                <div>
                  <FieldLabel htmlFor="contact-phone" hint="facultatif">
                    Téléphone
                  </FieldLabel>
                  <Input
                    id="contact-phone"
                    type="tel"
                    name="phone"
                    autoComplete="tel"
                    placeholder="Si vous préférez être rappelé"
                    className={fieldText}
                  />
                </div>

                <div>
                  <FieldLabel htmlFor="contact-message">Message</FieldLabel>
                  <Textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={5}
                    placeholder="Votre animal, vos dates, votre commune, vos questions…"
                    className={fieldText}
                  />
                </div>

                {status === "error" && (
                  <p
                    role="alert"
                    className="rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-700"
                  >
                    Votre message n'est pas parti. Il est toujours dans le
                    formulaire : réessayez, ou appelez-moi au{" "}
                    <a
                      href={PHONE.href}
                      className="whitespace-nowrap font-semibold underline underline-offset-4"
                    >
                      {PHONE.display}
                    </a>
                    .
                  </p>
                )}

                <Button
                  type="submit"
                  disabled={status === "sending"}
                  className="w-full"
                >
                  {status === "sending"
                    ? "Envoi en cours..."
                    : "Envoyer le message"}
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
