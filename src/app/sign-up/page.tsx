import Link from "next/link";
import { redirect } from "next/navigation";
import { AuthShell } from "@/components/auth/auth-shell";
import { getCurrentUser } from "@/lib/auth";

function getSingleValue(
  value: string | string[] | undefined,
) {
  return Array.isArray(value) ? value[0] : value;
}

export default async function SignUpPage({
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
      eyebrow="Créer un compte"
      title="Démarrer dans Aurix"
      description="Créez votre compte pour accéder au workspace, cadrer vos audits et préparer l’import documentaire."
      footer={
        <p>
          Vous avez déjà un compte ?{" "}
          <Link href="/sign-in" className="font-semibold text-amber hover:text-amber-strong">
            Se connecter
          </Link>
        </p>
      }
    >
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-amber">
          Inscription
        </p>
        <h2 className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-foreground">
          Ouvrir votre espace
        </h2>
        <p className="mt-4 text-sm leading-7 text-muted">
          Ce MVP utilise une persistance locale pour démarrer rapidement.
        </p>
      </div>

      {error ? (
        <div className="mt-6 rounded-[22px] border border-[#ffb4a633] bg-[#ffb4a610] px-4 py-3 text-sm leading-7 text-[#ffd6cc]">
          {error}
        </div>
      ) : null}

      <form action="/auth/sign-up" method="post" className="mt-8 grid gap-5">
        <label className="grid gap-2">
          <span className="text-sm font-medium text-foreground">Nom</span>
          <input
            name="name"
            className="rounded-[18px] border border-line bg-black/20 px-4 py-3 text-sm text-foreground outline-none placeholder:text-muted focus:border-amber/50"
            placeholder="Ex. Camille Laurent"
            required
          />
        </label>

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
            placeholder="8 caractères minimum"
            required
          />
        </label>

        <button
          type="submit"
          className="mt-2 inline-flex justify-center rounded-[18px] bg-amber px-5 py-3 text-sm font-semibold text-[#140f08] shadow-[0_10px_40px_rgba(237,181,93,0.24)] hover:-translate-y-0.5 hover:bg-amber-strong"
        >
          Créer le compte
        </button>
      </form>
    </AuthShell>
  );
}
