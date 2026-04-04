import Link from "next/link";
import { StatusBadge } from "@/components/workspace/status-badge";
import { WorkspaceShell } from "@/components/workspace/workspace-shell";
import { listAuditsForUser } from "@/lib/audit-store";
import { requireUser } from "@/lib/auth";
import { getFrameworkById, workspaceRoadmap } from "@/lib/audits";

export default async function WorkspacePage() {
  const currentUser = await requireUser();
  const audits = await listAuditsForUser(currentUser.id);

  const averageScore =
    audits.length > 0
      ? Math.round(audits.reduce((total, audit) => total + audit.score, 0) / audits.length)
      : 0;

  const stats = [
    {
      label: "Analyses générées",
      value: `${audits.length}`,
      detail: "Rapports readiness disponibles dans votre workspace.",
    },
    {
      label: "Score moyen",
      value: audits.length > 0 ? `${averageScore}%` : "—",
      detail: "Lecture rapide du niveau de maturité actuel du portefeuille.",
    },
    {
      label: "Gaps critiques",
      value: `${audits.reduce((total, audit) => total + audit.criticalGapCount, 0)}`,
      detail: "Chantiers prioritaires ressortis par les dernières analyses.",
    },
  ];

  return (
    <WorkspaceShell
      eyebrow="Workspace"
      title="Piloter vos analyses de readiness"
      description="Le MVP produit est maintenant centré sur un résultat concret: qualifier une posture, calculer un score et produire un plan d’action que le client peut réellement exploiter."
      actions={
        <Link
          href="/workspace/new"
          className="inline-flex rounded-full bg-amber px-6 py-3.5 text-sm font-semibold text-[#140f08] shadow-[0_10px_40px_rgba(237,181,93,0.24)] hover:-translate-y-0.5 hover:bg-amber-strong"
        >
          Nouvelle analyse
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
                  Analyses
                </p>
                <h2 className="mt-4 text-2xl font-semibold tracking-[-0.03em] text-foreground">
                  Rapports générés
                </h2>
              </div>
              <p className="max-w-xl text-sm leading-7 text-muted">
                Chaque analyse comprend un score, un diagnostic par domaine, des
                écarts priorisés et un plan d’action exportable.
              </p>
            </div>

            {audits.length === 0 ? (
              <div className="mt-8 rounded-[28px] border border-dashed border-line-strong bg-black/12 p-7">
                <p className="text-sm font-semibold uppercase tracking-[0.22em] text-amber">
                  Aucun rapport pour le moment
                </p>
                <h3 className="mt-4 text-2xl font-semibold text-foreground">
                  Lancez votre première évaluation en moins de 10 minutes
                </h3>
                <p className="mt-4 max-w-2xl text-sm leading-7 text-muted">
                  Le questionnaire de readiness alimente immédiatement le moteur
                  d’analyse Aurix. Vous obtenez ensuite un rapport client prêt à partager.
                </p>
                <Link
                  href="/workspace/new"
                  className="mt-6 inline-flex rounded-[16px] bg-amber px-5 py-3 text-sm font-semibold text-[#140f08] shadow-[0_10px_40px_rgba(237,181,93,0.24)] hover:-translate-y-0.5 hover:bg-amber-strong"
                >
                  Démarrer l’analyse
                </Link>
              </div>
            ) : (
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
                            {audit.company}
                          </h3>
                          <p className="mt-2 text-sm uppercase tracking-[0.22em] text-muted">
                            {audit.name}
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
                              Questions
                            </p>
                            <p className="mt-3 text-3xl font-semibold text-foreground">
                              {audit.questionsAnswered}
                            </p>
                          </div>
                          <div className="rounded-[22px] border border-line bg-black/20 p-4">
                            <p className="text-xs uppercase tracking-[0.24em] text-muted">
                              Gaps critiques
                            </p>
                            <p className="mt-3 text-3xl font-semibold text-foreground">
                              {audit.criticalGapCount}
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
                          Ouvrir le rapport
                        </Link>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </section>
        </div>

        <aside className="grid gap-6">
          <section className="aurix-panel aurix-border rounded-[32px] p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-amber">
              Roadmap produit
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
                        index <= 2
                          ? "bg-amber text-[#140f08]"
                          : "border border-line bg-white/5 text-muted"
                      }`}
                    >
                      {index <= 2 ? "MVP" : "À venir"}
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
              Valeur client
            </p>
            <p className="mt-4 text-sm leading-7 text-muted">
              L’objectif n’est plus de montrer une vision produit, mais de produire
              une restitution qu’un client à 49 €/mois peut utiliser pour cadrer ses
              vrais prochains chantiers de conformité.
            </p>
          </section>
        </aside>
      </div>
    </WorkspaceShell>
  );
}
