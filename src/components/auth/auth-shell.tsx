import Link from "next/link";
import type { ReactNode } from "react";

export function AuthShell({
  eyebrow,
  title,
  description,
  children,
  footer,
}: {
  eyebrow: string;
  title: string;
  description: string;
  children: ReactNode;
  footer: ReactNode;
}) {
  return (
    <main className="min-h-svh bg-[radial-gradient(circle_at_top_left,rgba(246,201,123,0.16),transparent_24%),linear-gradient(180deg,#090806_0%,#060606_100%)]">
      <div className="mx-auto flex min-h-svh max-w-6xl flex-col px-6 py-6 sm:px-8 lg:px-12">
        <header className="flex items-center justify-between">
          <Link
            href="/"
            className="font-display text-2xl tracking-[0.18em] text-amber uppercase"
          >
            Aurix
          </Link>
          <Link
            href="/"
            className="rounded-full border border-line bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-muted hover:border-amber/40 hover:text-foreground"
          >
            Retour au site
          </Link>
        </header>

        <div className="grid flex-1 items-center gap-10 py-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(360px,0.85fr)]">
          <section className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-amber">
              {eyebrow}
            </p>
            <h1 className="mt-6 text-5xl font-semibold tracking-[-0.05em] text-foreground sm:text-6xl">
              {title}
            </h1>
            <p className="mt-6 text-lg leading-8 text-muted">{description}</p>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {[
                "Accès au workspace protégé",
                "Comptes par e-mail et mot de passe",
                "Session active sur toute la web app",
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-[24px] border border-line bg-black/15 p-4 text-sm leading-7 text-muted"
                >
                  {item}
                </div>
              ))}
            </div>
          </section>

          <section className="aurix-panel aurix-border rounded-[32px] p-6 sm:p-8">
            {children}
            <div className="mt-8 border-t border-line/70 pt-6 text-sm leading-7 text-muted">
              {footer}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
