// Transmet au formulaire la prestation choisie sur une carte, pour que le
// visiteur n'ait pas à la ressaisir.
export type ContactRequest = { topic: string; offer: string };

const EVENT = "contact-request";

export function requestContact(request: ContactRequest) {
  window.dispatchEvent(new CustomEvent(EVENT, { detail: request }));
}

export function onContactRequest(listener: (r: ContactRequest) => void) {
  const handler = (e: Event) =>
    listener((e as CustomEvent<ContactRequest>).detail);
  window.addEventListener(EVENT, handler);
  return () => window.removeEventListener(EVENT, handler);
}
