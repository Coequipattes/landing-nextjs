import { X } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

type Notice = { tone: "success" | "error"; text: string };

// Lance une action admin et affiche son résultat. `attempt` renvoie `false` si
// l'action a échoué.
export function useAdminAction() {
  const [notice, setNotice] = useState<Notice | null>(null);

  const attempt = useCallback(
    async (action: () => Promise<void>, success?: string) => {
      setNotice(null);
      try {
        await action();
        if (success) setNotice({ tone: "success", text: success });
        return true;
      } catch (err) {
        setNotice({
          tone: "error",
          text: err instanceof Error ? err.message : "Une erreur est survenue.",
        });
        return false;
      }
    },
    [],
  );

  const dismiss = useCallback(() => setNotice(null), []);

  return { attempt, notice, dismiss };
}

// Fixé en bas de l'écran : visible où que l'on soit dans une longue liste.
export function AdminNotice({
  notice,
  onDismiss,
}: {
  notice: Notice | null;
  onDismiss: () => void;
}) {
  useEffect(() => {
    if (notice?.tone !== "success") return;
    const timer = setTimeout(onDismiss, 4000);
    return () => clearTimeout(timer);
  }, [notice, onDismiss]);

  return (
    <div
      role={notice?.tone === "error" ? "alert" : "status"}
      className="pointer-events-none fixed inset-x-4 bottom-4 z-20 flex justify-center"
    >
      {notice && (
        <div
          className={`pointer-events-auto flex w-full max-w-md items-center gap-2 rounded-xl border py-1 pr-1 pl-4 text-sm shadow-lg ${
            notice.tone === "error"
              ? "border-rose bg-blush text-accent-foreground"
              : "border-border bg-card text-foreground"
          }`}
        >
          <span className="min-w-0 flex-1 py-2">{notice.text}</span>
          <button
            type="button"
            onClick={onDismiss}
            aria-label="Fermer le message"
            className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-lg"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
