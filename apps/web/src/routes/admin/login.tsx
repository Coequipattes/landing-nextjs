import { Button } from "@coequipattes/ui/components/button";
import { Input } from "@coequipattes/ui/components/input";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/admin/login")({
  component: LoginPage,
});

function LoginPage() {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const form = e.currentTarget;
    const data = new FormData(form);

    const res = await fetch("/api/admin/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: data.get("email"),
        password: data.get("password"),
      }),
    }).catch(() => null);

    if (res?.ok) {
      navigate({ to: "/admin/dashboard" });
    } else {
      setError(
        !res
          ? "Connexion impossible. Vérifiez le réseau et réessayez."
          : res.status === 429
            ? "Trop de tentatives, réessayez dans 15 minutes"
            : "Identifiants invalides",
      );
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-svh items-center justify-center px-4 py-8">
      <div className="w-full max-w-sm">
        <h1 className="mb-8 text-center font-display text-3xl">
          Administration
        </h1>

        <form
          onSubmit={handleSubmit}
          className="space-y-5 rounded-xl border border-border bg-card p-6 shadow-sm sm:p-8"
        >
          {error && (
            <div
              role="alert"
              className="rounded-lg bg-blush px-4 py-2 text-sm text-accent-foreground"
            >
              {error}
            </div>
          )}

          <div>
            <label
              htmlFor="login-email"
              className="mb-1 block text-sm font-medium"
            >
              Email
            </label>
            <Input
              id="login-email"
              type="email"
              name="email"
              autoComplete="username"
              required
            />
          </div>

          <div>
            <label
              htmlFor="login-password"
              className="mb-1 block text-sm font-medium"
            >
              Mot de passe
            </label>
            <Input
              id="login-password"
              type="password"
              name="password"
              autoComplete="current-password"
              required
            />
          </div>

          <Button type="submit" disabled={loading} className="w-full">
            {loading ? "Connexion..." : "Se connecter"}
          </Button>
        </form>
      </div>
    </main>
  );
}
