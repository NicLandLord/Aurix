import Link from "next/link";
import type { ReactNode } from "react";
import { getCurrentUser } from "@/lib/auth";

const navigation = [
  { href: "/workspace", label: "Audits" },
  { href: "/workspace/new", label: "Nouveau dossier" },
];

function getSubscriptionLabel(
  tier: "starter" | "professional" | "enterprise",
) {
  switch (tier) {
    case "starter":
      return "Starter";
    case "professional":
      return "Professional";
    case "enterprise":
      return "Enterprise";
    default:
      return tier;
  }
}

export async function WorkspaceShell({
  title,
  eyebrow,
  description,
  actions,
  children,
}: {
  title: string;
  eyebrow: string;
  description: string;
  actions?: ReactNode;
  children: ReactNode;
}) {
  const currentUser = await getCurrentUser();

  return (
    <main className="min-h-svh bg-[radial-gradient(circle_at_top_left,rgba(246,201,123,0.14),transparent_22%),linear-gradient(180deg,#070706_0%,#0a0908_100%)]">
      <div className="mx-auto max-w-7xl px-6 py-6 sm:px-8 lg:px-12">
        <header className="aurix-panel aurix-border rounded-[28px] px-5 py-5 sm:px-7">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <Link
                href="/"
                className="font-display text-2xl tracking-[0.18em] text-amber uppercase"
              >
                Aurix
              </Link>
              <div className="mt-4 flex flex-wrap gap-3">
                {navigation.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="rounded-full border border-line bg-black/20 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-muted hover:border-amber/40 hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
            {currentUser ? (
              <div className="flex flex-col gap-3 text-sm text-muted sm:items-end">
                <div className="flex flex-wrap justify-end gap-2">
                  <span className="rounded-full border border-line bg-amber-soft px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-amber-strong">
                    {currentUser.role === "admin" ? "Admin" : "Compte actif"}
                  </span>
                  <span className="rounded-full border border-line bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-foreground">
                    {getSubscriptionLabel(currentUser.subscriptionTier)}
                  </span>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-foreground">{currentUser.name}</p>
                  <p>{currentUser.email}</p>
                </div>
                <form action="/auth/sign-out" method="post">
                  <button
                    type="submit"
                    className="rounded-full border border-line bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-muted hover:border-amber/40 hover:text-foreground"
                  >
                    Se déconnecter
                  </button>
                </form>
              </div>
            ) : (
              <div className="flex flex-col gap-3 text-sm text-muted sm:items-end">
                <span className="rounded-full border border-line bg-amber-soft px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-amber-strong">
                  MVP web app
                </span>
                <span>Surface applicative initiale pour lancer les premiers audits.</span>
              </div>
            )}
          </div>
        </header>

        <section className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-amber">
              {eyebrow}
            </p>
            <h1 className="mt-4 text-4xl font-semibold tracking-[-0.04em] text-foreground sm:text-5xl">
              {title}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-8 text-muted sm:text-lg">
              {description}
            </p>
          </div>
          {actions ? <div className="lg:justify-self-end">{actions}</div> : null}
        </section>

        <section className="mt-8">{children}</section>
      </div>
    </main>
  );
}
