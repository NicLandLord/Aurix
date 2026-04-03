import Link from "next/link";
import { StatusBadge } from "@/components/workspace/status-badge";
import { WorkspaceShell } from "@/components/workspace/workspace-shell";
import { audits, getFrameworkById, workspaceRoadmap } from "@/lib/audits";

const stats = [
  {
    label: "Audits actifs",
    value: `${audits.length}`,
    detail: "Premiers dossiers suivis dans la web app",
  },
  {
    label: "Preuves mappées",
    value: `${audits.reduce((total, audit) => total + audit.evidenceMapped, 0)}`,
    detail: "Artefacts déjà reliés à des contrôles",
  },
  {
    label: "Documents reçus",
    value: `${audits.reduce((total, audit) => total + audit.documentsReceived, 0)}`,
    detail: "Pièces collectées avant analyse complète",
  },
];

export default function WorkspacePage() {
  return (
    <WorkspaceShell
      eyebrow="Phase 1"
      title="Piloter les premiers audits depuis une vraie web app"
      description="Cette première itération pose le workspace produit : liste des audits, statuts, progression et accès au flux de création. La persistance et l’intake documentaire réel arrivent ensuite."
      actions={
        <Link
          href="/workspace/new"
          className="inline-flex rounded-full bg-amber px-6 py-3.5 text-sm font-semibold text-[#140f08] shadow-[0_10px_40px_rgba(237,181,93,0.24)] hover:-translate-y-0.5 hover:bg-amber-strong"
        >
          Nouveau dossier d’audit
        </Link>
      }
    >
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_360px]">
        <div className="grid gap-6">
          <section className="grid gap-4 md:grid-cols-3">
            {stats.map((stat) => (
              <article
                key={stat.label}
                className="aurix-panel aurix-border rounded-[28px] p-5"
              >
                <p className="text-xs uppercase tracking-[0.26em] text-muted">
                  {stat.label}
                </p>
                <p className="mt-4 text-4xl font-semibold tracking-[-0.04em] text-foreground">
                  {stat.value}
                </p>
                <p className="mt-3 text-sm leading-7 text-muted">{stat.detail}</p>
              </article>
            ))}
          </section>

          <section className="aurix-panel aurix-border rounded-[32px] p-6 sm:p-7">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-amber">
                  Audits
                </p>
                <h2 className="mt-4 text-2xl font-semibold tracking-[-0.03em] text-foreground">
                  Portefeuille initial
                </h2>
              </div>
              <p className="max-w-xl text-sm leading-7 text-muted">
                Chaque dossier prépare la suite du MVP : intake documentaire,
                gap analysis IA et plan de remédiation.
              </p>
            </div>

            <div className="mt-8 grid gap-5">
              {audits.map((audit) => {
                const framework = getFrameworkById(audit.framework);

                return (
                  <article
                    key={audit.slug}
                    className="rounded-[28px] border border-line bg-black/15 p-5"
                  >
                    <div className="flex flex-col gap-5 xl:flex-row xl:items-start xl:justify-between">
                      <div className="max-w-2xl">
                        <div className="flex flex-wrap items-center gap-3">
                          <StatusBadge variant="status" value={audit.status} />
                          <StatusBadge variant="stage" value={audit.stage} />
                          <span className="text-xs uppercase tracking-[0.24em] text-muted">
                            {framework?.label}
                          </span>
                        </div>
                        <h3 className="mt-4 text-2xl font-semibold text-foreground">
                          {audit.name}
                        </h3>
                        <p className="mt-2 text-sm uppercase tracking-[0.22em] text-muted">
                          {audit.company}
                        </p>
                        <p className="mt-5 text-sm leading-7 text-muted">
                          {audit.summary}
                        </p>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-3 xl:min-w-[340px] xl:grid-cols-1">
                        <div className="rounded-[22px] border border-line bg-black/20 p-4">
                          <p className="text-xs uppercase tracking-[0.24em] text-muted">
                            Score
                          </p>
                          <p className="mt-3 text-3xl font-semibold text-foreground">
                            {audit.score}%
                          </p>
                        </div>
                        <div className="rounded-[22px] border border-line bg-black/20 p-4">
                          <p className="text-xs uppercase tracking-[0.24em] text-muted">
                            Preuves mappées
                          </p>
                          <p className="mt-3 text-3xl font-semibold text-foreground">
                            {audit.evidenceMapped}
                          </p>
                        </div>
                        <div className="rounded-[22px] border border-line bg-black/20 p-4">
                          <p className="text-xs uppercase tracking-[0.24em] text-muted">
                            Documents reçus
                          </p>
                          <p className="mt-3 text-3xl font-semibold text-foreground">
                            {audit.documentsReceived}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 flex flex-col gap-4 border-t border-line/70 pt-5 sm:flex-row sm:items-center sm:justify-between">
                      <div className="text-sm leading-7 text-muted">
                        <p>{audit.targetDate}</p>
                        <p>{audit.updatedAt}</p>
                      </div>
                      <Link
                        href={`/workspace/audits/${audit.slug}`}
                        className="inline-flex justify-center rounded-[16px] border border-line-strong bg-panel/60 px-5 py-3 text-sm font-semibold text-foreground hover:-translate-y-0.5 hover:border-amber/50 hover:bg-panel-strong"
                      >
                        Ouvrir le dossier
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        </div>

        <aside className="grid gap-6">
          <section className="aurix-panel aurix-border rounded-[32px] p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-amber">
              Feuille de route
            </p>
            <div className="mt-6 grid gap-4">
              {workspaceRoadmap.map((item, index) => (
                <article
                  key={item.id}
                  className="rounded-[24px] border border-line bg-black/15 p-4"
                >
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-sm font-semibold uppercase tracking-[0.22em] text-foreground">
                      {item.title}
                    </p>
                    <span
                      className={`rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] ${
                        index === 0
                          ? "bg-amber text-[#140f08]"
                          : "border border-line bg-white/5 text-muted"
                      }`}
                    >
                      {index === 0 ? "En cours" : "À venir"}
                    </span>
                  </div>
                  <h3 className="mt-3 text-lg font-semibold text-foreground">
                    {item.label}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-muted">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </section>

          <section className="aurix-panel aurix-border rounded-[32px] p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-amber">
              Décision produit
            </p>
            <p className="mt-4 text-sm leading-7 text-muted">
              On commence étroit : un flux de cadrage d’audit crédible. Ensuite,
              on branche les documents, puis l’analyse IA, puis les connecteurs
              enterprise.
            </p>
          </section>
        </aside>
      </div>
    </WorkspaceShell>
  );
}
