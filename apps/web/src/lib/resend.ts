import { Resend } from "resend";
import { serverEnv } from "./env.server";

let resend: Resend | null = null;

function getResend() {
  if (!resend) {
    resend = new Resend(serverEnv.resendApiKey);
  }
  return resend;
}

export async function sendContactEmail({
  name,
  email,
  phone,
  subject,
  message,
}: {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
}) {
  // Resend ne lève pas d'exception : un refus revient dans `error`.
  const { error } = await getResend().emails.send({
    from: serverEnv.contactEmailFrom,
    to: serverEnv.contactEmailTo,
    replyTo: email,
    subject: `[Co'équi'pattes] ${subject} — ${name}`,
    text: `Nouveau message de ${name} (${email})\n${phone ? `Téléphone : ${phone}\n` : ""}\nSujet : ${subject}\n\n${message}`,
  });
  if (error) throw new Error(`Resend: ${error.name} ${error.message}`);
}
