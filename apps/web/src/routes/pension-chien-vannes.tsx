import { createFileRoute, redirect } from "@tanstack/react-router";

// Redirection permanente (301) : la pension pour chien n'est plus proposée,
// la garde à domicile est l'alternative la plus proche.
export const Route = createFileRoute("/pension-chien-vannes")({
  beforeLoad: () => {
    throw redirect({ to: "/garde-a-domicile-vannes", statusCode: 301 });
  },
});
