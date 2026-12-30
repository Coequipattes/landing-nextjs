import {
  createFileRoute,
  Link,
  Outlet,
  useLocation,
  useNavigate,
} from "@tanstack/react-router";

const navItems = [
  { to: "/admin/dashboard", label: "Dashboard" },
  { to: "/admin/dashboard/galerie", label: "Galerie" },
  { to: "/admin/dashboard/temoignages", label: "Témoignages" },
] as const;

export const Route = createFileRoute("/admin/dashboard")({
  component: DashboardLayout,
});

function DashboardLayout() {
  const pathname = useLocation({ select: (l) => l.pathname });
  const navigate = useNavigate();

  async function handleLogout() {
    await fetch("/api/admin/auth", { method: "DELETE" });
    navigate({ to: "/admin/login" });
  }

  return (
    <div className="min-h-svh md:flex">
      {/* Bandeau et onglets en haut sur mobile, colonne à gauche dès `md`. */}
      <aside className="sticky top-0 z-10 flex flex-wrap items-center justify-between border-b border-border bg-card px-4 pt-1 md:h-svh md:w-56 md:shrink-0 md:flex-col md:flex-nowrap md:items-stretch md:border-r md:border-b-0 md:p-6">
        <div className="font-display text-xl text-primary md:mb-8">
          Co'équi'pattes
        </div>
        <button
          type="button"
          onClick={handleLogout}
          className="-mr-2 h-11 cursor-pointer px-2 text-sm text-muted-foreground transition-colors hover:text-primary md:order-last md:mr-0"
        >
          Déconnexion
        </button>
        <nav
          aria-label="Administration"
          className="-mx-4 grid w-[calc(100%+2rem)] grid-cols-3 md:mx-0 md:block md:w-auto md:flex-1 md:space-y-1"
        >
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: true }}
              className={`flex h-11 items-center justify-center border-b-2 text-sm font-medium transition-colors md:justify-start md:rounded-lg md:border-b-0 md:px-3 ${
                pathname === item.to
                  ? "border-rose text-primary md:bg-blush/60"
                  : "border-transparent text-muted-foreground hover:text-foreground md:hover:bg-secondary"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </aside>

      <main className="min-w-0 flex-1 px-4 pt-6 pb-24 md:p-8">
        <Outlet />
      </main>
    </div>
  );
}
