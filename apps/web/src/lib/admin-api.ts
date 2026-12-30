// `fetch` pour les pages admin : lève une erreur lisible au lieu de laisser un
// échec passer inaperçu, et renvoie à la connexion si la session a expiré.
export async function adminFetch(
  url: string,
  init?: RequestInit,
): Promise<Response> {
  let res: Response;
  try {
    res = await fetch(url, init);
  } catch {
    throw new Error("Connexion impossible. Vérifiez le réseau et réessayez.");
  }

  if (res.status === 401) {
    window.location.assign("/admin/login");
    throw new Error("Session expirée, reconnectez-vous.");
  }
  if (!res.ok) {
    const body = await res.json().catch(() => null);
    throw new Error(
      typeof body?.error === "string"
        ? body.error
        : "Une erreur est survenue, réessayez.",
    );
  }
  return res;
}
