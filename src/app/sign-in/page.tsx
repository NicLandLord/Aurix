import Link from "next/link";
import { redirect } from "next/navigation";
import { AuthShell } from "@/components/auth/auth-shell";
import { getCurrentUser } from "@/lib/auth";

function getSingleValue(
  value: string | string[] | undefined,
) {
  return Array.isArray(value) ? value[0] : value;
}

export default async function SignInPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const currentUser = await getCurrentUser();

  if (currentUser) {
    redirect("/workspace");
  }

  const params = await searchParams;
  const error = getSingleValue(params.error);

  return (
    <AuthShell
      eyebrow="Connexion"
      title="Retrouver votre workspace"
      description="Connectez-vous pour consulter vos audits, créer de nouveaux dossiers et poursuivre le flux Aurix."
      footer={
        <p>
          Pas encore de compte ?{" "}
          <Link href="/sign-up" className="font-semibold text-amber hover:text-amber-strong">
            Créer un compte
          </Link>
        </p>
      }
    >
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-amber">
          Connexion
        </p>
        <h2 className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-foreground">
          Accéder à l’app
        </h2>
        <p className="mt-4 text-sm leading-7 text-muted">
          Le workspace est maintenant protégé et réservé aux comptes authentifiés.
        </p>
      </div>

      {error ? (
        <div className="mt-6 rounded-[22px] border border-[#ffb4a633] bg-[#ffb4a610] px-4 py-3 text-sm leading-7 text-[#ffd6cc]">
          {error}
        </div>
      ) : null}

      <form action="/auth/sign-in" method="post" className="mt-8 grid gap-5">
        <label className="grid gap-2">
          <span className="text-sm font-medium text-foreground">Adresse e-mail</span>
          <input
            type="email"
            name="email"
            className="rounded-[18px] border border-line bg-black/20 px-4 py-3 text-sm text-foreground outline-none placeholder:text-muted focus:border-amber/50"
            placeholder="camille@entreprise.com"
            required
          />
        </label>

        <label className="grid gap-2">
          <span className="text-sm font-medium text-foreground">Mot de passe</span>
          <input
            type="password"
            name="password"
            minLength={8}
            className="rounded-[18px] border border-line bg-black/20 px-4 py-3 text-sm text-foreground outline-none placeholder:text-muted focus:border-amber/50"
            placeholder="Votre mot de passe"
            required
          />
        </label>

        <button
          type="submit"
          className="mt-2 inline-flex justify-center rounded-[18px] bg-amber px-5 py-3 text-sm font-semibold text-[#140f08] shadow-[0_10px_40px_rgba(237,181,93,0.24)] hover:-translate-y-0.5 hover:bg-amber-strong"
        >
          Se connecter
        </button>
      </form>
    </AuthShell>
  );
}
