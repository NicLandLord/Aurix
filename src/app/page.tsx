import Link from "next/link";
import { getCurrentUser } from "@/lib/auth";

const features = [
  {
    index: "00",
    title: "Readiness questionnaire",
    description:
      "Un questionnaire web structuré pour qualifier la posture sécurité, le périmètre et les processus critiques avant l'audit.",
  },
  {
    index: "01",
    title: "AI gap analysis",
    description:
      "Repérez en quelques minutes les écarts entre vos politiques existantes et les exigences de contrôle attendues.",
  },
  {
    index: "02",
    title: "Multi-framework support",
    description:
      "SOC 2, ISO 27001, NIST, GDPR et HIPAA dans un seul moteur d’analyse, sans reconstruire votre méthodologie à chaque audit.",
  },
  {
    index: "03",
    title: "Automated evidence collection",
    description:
      "Centralisez automatiquement les preuves, documents et artefacts à joindre à vos dossiers d’audit.",
  },
  {
    index: "04",
    title: "Real-time compliance scoring",
    description:
      "Suivez l’évolution de votre maturité avec un scoring clair, immédiatement exploitable par la sécurité et la direction.",
  },
  {
    index: "05",
    title: "Plain-language reports",
    description:
      "Produisez des rapports lisibles par les équipes opérationnelles comme par les décideurs, avec priorisation et plan d’action.",
  },
];

const steps = [
  {
    step: "01",
    title: "Complete assessment",
    description:
      "Répondez au questionnaire de readiness pour cadrer votre posture actuelle et votre framework cible.",
  },
  {
    step: "02",
    title: "AI analyzes gaps",
    description:
      "Aurix identifie les écarts, les redondances et les zones de risque entre vos documents et les frameworks ciblés.",
  },
  {
    step: "03",
    title: "Get remediation plan",
    description:
      "Recevez une feuille de route priorisée, avec les actions correctives les plus critiques à lancer immédiatement.",
  },
];

const pricing = [
  {
    tier: "Starter",
    summary: "Parfait pour les startups qui visent leur première certification.",
    price: "$49",
    cadence: "/mo",
    features: [
      "1 référentiel de conformité",
      "Analyse d’écarts par IA",
      "Collecte de preuves basique",
      "Tableau de bord du score de conformité",
      "Rapports en langage clair",
      "Support par e-mail",
    ],
    ctaLabel: "Choisir Starter",
    ctaHref: "https://buy.stripe.com/test_9B6bJ20ha9mm8Lx38X2B200",
  },
  {
    tier: "Professional",
    summary: "Pour les équipes en croissance qui gèrent plusieurs frameworks.",
    price: "$149",
    cadence: "/mo",
    features: [
      "Tous les référentiels de conformité",
      "Analyse d’écarts IA avancée",
      "Collecte de preuves automatisée",
      "Scoring de conformité en temps réel",
      "Modèles de rapports personnalisés",
      "Support prioritaire",
      "Collaboration d’équipe jusqu’à 10 membres",
      "Accès API",
    ],
    badge: "Le plus populaire",
    ctaLabel: "Choisir Professional",
    ctaHref: "https://buy.stripe.com/test_fZu3cwd3W1TUf9V10P2B201",
    featured: true,
  },
  {
    tier: "Enterprise",
    summary: "Pour les organisations avec des besoins de conformité complexes.",
    price: "$399",
    cadence: "/mo",
    features: [
      "Tout ce qui est inclus dans Professional",
      "Support de frameworks personnalisés",
      "Conseiller conformité dédié",
      "SSO et sécurité avancée",
      "Membres illimités",
      "Intégrations sur mesure",
      "SLA garanti",
      "Support on-call",
    ],
    ctaLabel: "Choisir Enterprise",
    ctaHref: "https://buy.stripe.com/test_3cIbJ20ha0PQf9V10P2B202",
  },
];

const frameworks = ["SOC 2", "ISO 27001", "NIST", "GDPR", "HIPAA", "NIS2"];

export default async function Home() {
  const currentUser = await getCurrentUser();

  return (
    <main className="relative isolate overflow-hidden">
      <section className="relative min-h-svh overflow-hidden">
        <div className="hero-grid absolute inset-0 opacity-40" />
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#f6c97b12] to-transparent" />
        <div className="mx-auto flex min-h-svh w-full max-w-7xl flex-col px-6 pb-16 pt-6 sm:px-8 lg:px-12">
          <header className="fade-rise flex items-center justify-between border-b border-line/60 pb-5">
            <div>
              <p className="font-display text-2xl tracking-[0.18em] text-amber uppercase">
                Aurix
              </p>
              <p className="mt-1 text-xs uppercase tracking-[0.32em] text-muted">
                AI Compliance Audit Platform
              </p>
            </div>
            <Link
              href={currentUser ? "/workspace" : "/sign-in"}
              className="hidden rounded-full border border-line-strong bg-panel/70 px-5 py-2 text-sm font-semibold text-foreground shadow-[0_0_30px_rgba(237,181,93,0.08)] hover:-translate-y-0.5 hover:border-amber/60 hover:bg-panel-strong md:inline-flex"
            >
              {currentUser ? "Ouvrir la web app" : "Se connecter"}
            </Link>
          </header>

          <div className="relative grid flex-1 items-center gap-16 py-14 lg:grid-cols-[minmax(0,1.05fr)_minmax(320px,0.95fr)] lg:py-20">
            <div className="max-w-3xl">
              <p className="fade-rise inline-flex rounded-full border border-line bg-amber-soft px-4 py-2 text-xs font-semibold uppercase tracking-[0.32em] text-amber-strong">
                Designed for security, GRC and compliance teams
              </p>
              <h1 className="fade-rise-delay mt-8 max-w-4xl text-5xl font-semibold leading-[1.02] tracking-[-0.05em] text-foreground sm:text-6xl lg:text-7xl">
                Cybersecurity Compliance, Powered by AI
              </h1>
              <p className="fade-rise-delay mt-6 max-w-2xl text-lg leading-8 text-muted sm:text-xl">
                Transformez des semaines d’audit manuel en quelques heures.
                Aurix consolide vos politiques, détecte les écarts et génère un
                plan de remédiation exploitable par vos équipes.
              </p>
              <div className="fade-rise-delay-2 mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
                <Link
                  href={currentUser ? "/workspace/new" : "/sign-up"}
                  className="rounded-full bg-amber px-6 py-3.5 text-sm font-semibold text-[#140f08] shadow-[0_10px_40px_rgba(237,181,93,0.24)] hover:-translate-y-0.5 hover:bg-amber-strong"
                >
                  {currentUser ? "Lancer une analyse" : "Créer un compte"}
                </Link>
                <p className="text-sm leading-7 text-muted">
                  Questionnaire live, scoring immédiat et rapport exploitable à partager.
                </p>
              </div>

              <div className="fade-rise-delay-2 mt-12 border-t border-line/60 pt-6">
                <p className="text-xs uppercase tracking-[0.3em] text-muted">
                  Framework coverage
                </p>
                <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-foreground/88">
                  {frameworks.map((framework) => (
                    <span key={framework} className="tracking-[0.18em] uppercase">
                      {framework}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="fade-rise-delay relative mx-auto flex w-full max-w-[520px] justify-center lg:justify-end">
              <div className="aurix-ring relative aspect-square w-full max-w-[460px] rounded-full border border-line" />
              <div className="aurix-panel aurix-border absolute left-0 top-[12%] w-[68%] rounded-[28px] p-5 shadow-[0_30px_80px_rgba(0,0,0,0.35)]">
                <p className="text-xs uppercase tracking-[0.28em] text-muted">
                  AI audit engine
                </p>
                <div className="mt-5 space-y-4">
                  <div className="rounded-2xl border border-line bg-black/20 p-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted">Compliance score</span>
                      <span className="font-semibold text-success">87%</span>
                    </div>
                    <div className="mt-3 h-2 rounded-full bg-white/8">
                      <div className="h-2 w-[87%] rounded-full bg-gradient-to-r from-amber to-amber-strong" />
                    </div>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-2xl border border-line bg-black/20 p-4">
                      <p className="text-xs uppercase tracking-[0.24em] text-muted">
                        Gaps found
                      </p>
                      <p className="mt-3 text-3xl font-semibold text-foreground">
                        14
                      </p>
                    </div>
                    <div className="rounded-2xl border border-line bg-black/20 p-4">
                      <p className="text-xs uppercase tracking-[0.24em] text-muted">
                        Evidence mapped
                      </p>
                      <p className="mt-3 text-3xl font-semibold text-foreground">
                        128
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="aurix-panel aurix-border absolute bottom-[9%] right-0 w-[72%] rounded-[28px] p-5 shadow-[0_30px_80px_rgba(0,0,0,0.35)]">
                <p className="text-xs uppercase tracking-[0.28em] text-muted">
                  Executive summary
                </p>
                <ul className="mt-5 space-y-4 text-sm leading-7 text-muted">
                  <li className="border-b border-line/70 pb-4">
                    <span className="font-semibold text-foreground">
                      Priorité élevée
                    </span>{" "}
                    sur la gestion des accès privilégiés.
                  </li>
                  <li className="border-b border-line/70 pb-4">
                    3 politiques nécessitent une mise à jour pour couvrir les
                    contrôles ISO 27001 et NIST.
                  </li>
                  <li>
                    Rapport en langage clair prêt à partager avec la direction
                    et les auditeurs externes.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-glow relative border-t border-line/60 bg-black/15">
        <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-12">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.3em] text-amber">
              Key features
            </p>
            <h2 className="mt-5 text-3xl font-semibold tracking-[-0.04em] text-foreground sm:text-4xl">
              Une plateforme pensée pour réduire le coût, le délai et la charge
              opérationnelle de vos audits.
            </h2>
          </div>
          <div className="mt-14 grid gap-6 lg:grid-cols-5">
            {features.map((feature) => (
              <article
                key={feature.title}
                className="aurix-border aurix-panel group flex min-h-[250px] flex-col justify-between rounded-[28px] p-6 hover:-translate-y-1 hover:border-amber/40"
              >
                <div>
                  <p className="text-xs uppercase tracking-[0.32em] text-muted">
                    {feature.index}
                  </p>
                  <h3 className="mt-6 text-xl font-semibold text-foreground">
                    {feature.title}
                  </h3>
                </div>
                <p className="mt-8 text-sm leading-7 text-muted">
                  {feature.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-glow relative">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 py-20 sm:px-8 lg:grid-cols-[0.92fr_1.08fr] lg:px-12">
          <div className="max-w-xl">
            <p className="text-xs uppercase tracking-[0.3em] text-amber">
              How it works
            </p>
            <h2 className="mt-5 text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">
              Un flux simple pour passer du document brut à une remédiation
              priorisée.
            </h2>
            <p className="mt-6 text-lg leading-8 text-muted">
              Aurix s’intègre à votre démarche de conformité existante et
              accélère l’analyse sans remplacer votre exigence métier.
            </p>
          </div>
          <div className="grid gap-5">
            {steps.map((step) => (
              <div
                key={step.step}
                className="aurix-border aurix-panel rounded-[28px] p-6 sm:p-8"
              >
                <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                  <div className="max-w-xl">
                    <p className="text-xs uppercase tracking-[0.3em] text-muted">
                      Step {step.step}
                    </p>
                    <h3 className="mt-3 text-2xl font-semibold text-foreground">
                      {step.title}
                    </h3>
                  </div>
                  <p className="max-w-xl text-sm leading-7 text-muted">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="pricing" className="section-glow relative border-t border-line/60">
        <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-12">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs uppercase tracking-[0.3em] text-amber">
                Pricing
              </p>
              <h2 className="mt-5 text-3xl font-semibold tracking-[-0.04em] text-foreground sm:text-4xl">
                Des offres claires pour structurer vos audits, de la première
                évaluation au programme conformité multi-framework.
              </h2>
            </div>
            <p className="max-w-xl text-sm leading-7 text-muted">
              Toutes les offres incluent l’analyse assistée par IA, le scoring
              de conformité et des rapports exploitables par les équipes
              sécurité et direction.
            </p>
          </div>

          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {pricing.map((plan) => (
              <article
                key={plan.tier}
                className={`relative flex min-h-[640px] flex-col rounded-[32px] p-7 ${
                  plan.featured
                    ? "aurix-border bg-[linear-gradient(180deg,rgba(246,201,123,0.14),rgba(28,23,17,0.96))] shadow-[0_20px_80px_rgba(237,181,93,0.12)]"
                    : "aurix-border aurix-panel"
                }`}
              >
                {plan.badge ? (
                  <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber px-4 py-1.5 text-xs font-semibold text-[#140f08] shadow-[0_8px_30px_rgba(237,181,93,0.2)]">
                    {plan.badge}
                  </div>
                ) : null}
                <p className="text-xs uppercase tracking-[0.3em] text-muted">
                  {plan.tier}
                </p>
                <p className="mt-4 max-w-sm text-sm leading-7 text-muted">
                  {plan.summary}
                </p>
                <div className="mt-8 flex items-end gap-2">
                  <span className="text-5xl font-semibold tracking-[-0.05em] text-foreground">
                    {plan.price}
                  </span>
                  <span className="pb-1 text-base text-muted">{plan.cadence}</span>
                </div>
                <ul className="mt-8 space-y-4 border-t border-line/70 pt-6 text-sm leading-7 text-muted">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <span className="mt-1 text-amber">✓</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href={plan.ctaHref}
                  className={`mt-auto inline-flex justify-center rounded-[16px] px-5 py-3.5 text-sm font-semibold ${
                    plan.featured
                      ? "bg-amber text-[#140f08] hover:-translate-y-0.5 hover:bg-amber-strong"
                      : "border border-line-strong bg-panel/60 text-foreground hover:-translate-y-0.5 hover:border-amber/60 hover:bg-panel-strong"
                  }`}
                >
                  {plan.ctaLabel}
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-glow relative">
        <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-12">
          <div className="aurix-border rounded-[36px] bg-[linear-gradient(120deg,rgba(246,201,123,0.08),rgba(11,10,9,0.96))] px-6 py-10 sm:px-10 sm:py-12 lg:px-14">
            <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
              <div className="max-w-2xl">
                <p className="text-xs uppercase tracking-[0.32em] text-amber">
                  Built for credible audits
                </p>
                <h2 className="mt-5 text-3xl font-semibold tracking-[-0.04em] text-foreground sm:text-4xl">
                  Offrez à vos clients, auditeurs et dirigeants une lecture
                  plus rapide de votre posture de conformité.
                </h2>
              </div>
              <div className="lg:justify-self-end">
                <Link
                  href={currentUser ? "/workspace" : "/sign-up"}
                  className="inline-flex rounded-full bg-amber px-6 py-3.5 text-sm font-semibold text-[#140f08] shadow-[0_10px_40px_rgba(237,181,93,0.24)] hover:-translate-y-0.5 hover:bg-amber-strong"
                >
                  {currentUser ? "Accéder au workspace" : "Ouvrir un compte"}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer id="footer" className="border-t border-line/60 bg-black/30">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-10 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:px-12">
          <div>
            <p className="font-display text-2xl tracking-[0.18em] text-amber uppercase">
              Aurix
            </p>
            <p className="mt-4 max-w-xl text-sm leading-7 text-muted">
              Plateforme d’audit de conformité cybersécurité pilotée par l’IA,
              conçue pour accélérer les analyses, structurer la remédiation et
              renforcer la crédibilité de vos programmes GRC.
            </p>
          </div>
          <div className="grid gap-8 sm:grid-cols-2">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-muted">
                Company info
              </p>
              <p className="mt-4 text-sm leading-7 text-foreground/90">
                Aurix
                <br />
                Plateforme SaaS B2B
                <br />
                Cybersécurité, conformité et audit assistés par IA
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-muted">
                Coverage
              </p>
              <p className="mt-4 text-sm leading-7 text-foreground/90">
                SOC 2
                <br />
                ISO 27001
                <br />
                NIST, GDPR, HIPAA
              </p>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
