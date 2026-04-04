import Link from "next/link";
import { notFound } from "next/navigation";
import { StatusBadge } from "@/components/workspace/status-badge";
import { WorkspaceShell } from "@/components/workspace/workspace-shell";
import { getAuditBySlugForUser } from "@/lib/audit-store";
import { requireUser } from "@/lib/auth";
import { getFrameworkById } from "@/lib/audits";

function getScoreTone(score: number) {
  if (score >= 75) {
    return "bg-[#9fd1a014] text-[#cfe8d0]";
  }

  if (score >= 55) {
    return "bg-[#edb55d16] text-[#f6d49a]";
  }

  return "bg-[#ffb4a610] text-[#ffd6cc]";
}

export default async function AuditDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const currentUser = await requireUser();
  const audit = await getAuditBySlugForUser(slug, currentUser.id);

  if (!audit) {
    notFound();
  }

  const framework = getFrameworkById(audit.framework);
  const emailHref = `mailto:${encodeURIComponent(
    audit.contactEmail,
  )}?subject=${encodeURIComponent(audit.report.emailSubject)}&body=${encodeURIComponent(
    audit.report.emailBody,
  )}`;

  return (
    <WorkspaceShell
      eyebrow="Rapport readiness"
      title={audit.company}
      description={audit.summary}
      actions={
        <div className="flex flex-wrap gap-3">
          <StatusBadge variant="status" value={audit.status} />
          <StatusBadge variant="stage" value={audit.stage} />
        </div>
      }
    >
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
        <div className="grid gap-6">
          <section className="grid gap-4 md:grid-cols-3">
            <article className="aurix-panel aurix-border rounded-[28px] p-5">
              <p className="text-xs uppercase tracking-[0.26em] text-muted">
                Framework
              </p>
              <p className="mt-4 text-3xl font-semibold text-foreground">
                {framework?.label}
              </p>
              <p className="mt-3 text-sm leading-7 text-muted">
                {framework?.description}
              </p>
            </article>
            <article className="aurix-panel aurix-border rounded-[28px] p-5">
              <p className="text-xs uppercase tracking-[0.26em] text-muted">
                Readiness score
              </p>
              <p className="mt-4 text-3xl font-semibold text-foreground">
                {audit.score}%
              </p>
              <p className="mt-3 text-sm leading-7 text-muted">
                {audit.readinessLabel}
              </p>
            </article>
            <article className="aurix-panel aurix-border rounded-[28px] p-5">
              <p className="text-xs uppercase tracking-[0.26em] text-muted">
                Contact
              </p>
              <p className="mt-4 text-2xl font-semibold text-foreground">
                {audit.owner}
              </p>
              <p className="mt-3 text-sm leading-7 text-muted">{audit.updatedAt}</p>
            </article>
          </section>

          <section className="aurix-panel aurix-border rounded-[32px] p-6 sm:p-7">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-amber">
                  Dashboard
                </p>
                <h2 className="mt-4 text-2xl font-semibold tracking-[-0.03em] text-foreground">
                  Score détaillé par domaine
                </h2>
              </div>
              <p className="text-sm leading-7 text-muted">
                {audit.questionsAnswered} réponses analysées pour produire ce rapport.
              </p>
            </div>
            <div className="mt-8 grid gap-4">
              {audit.categoryScores.map((category) => (
                <article
                  key={category.id}
                  className="rounded-[24px] border border-line bg-black/15 p-5"
                >
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div className="max-w-2xl">
                      <div className="flex items-center gap-3">
                        <h3 className="text-lg font-semibold text-foreground">
                          {category.label}
                        </h3>
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] ${getScoreTone(
                            category.score,
                          )}`}
                        >
                          {category.score}%
                        </span>
                      </div>
                      <p className="mt-3 text-sm leading-7 text-muted">
                        {category.summary}
                      </p>
                    </div>
                    <div className="w-full max-w-[220px]">
                      <div className="h-2 rounded-full bg-white/8">
                        <div
                          className="h-2 rounded-full bg-gradient-to-r from-amber to-amber-strong"
                          style={{ width: `${category.score}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="aurix-panel aurix-border rounded-[32px] p-6 sm:p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-amber">
              Écarts prioritaires
            </p>
            <div className="mt-8 grid gap-4">
              {audit.topGaps.map((gap) => (
                <article
                  key={gap.id}
                  className="rounded-[24px] border border-line bg-black/15 p-5"
                >
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <h3 className="text-xl font-semibold text-foreground">{gap.title}</h3>
                    <span className="rounded-full border border-line bg-[#edb55d10] px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-amber-strong">
                      {gap.priority}
                    </span>
                  </div>
                  <p className="mt-4 text-sm leading-7 text-muted">{gap.description}</p>
                  <div className="mt-5 grid gap-4 md:grid-cols-2">
                    <div className="rounded-[20px] border border-line bg-black/18 p-4">
                      <p className="text-xs uppercase tracking-[0.22em] text-muted">
                        Action recommandée
                      </p>
                      <p className="mt-3 text-sm leading-7 text-foreground">
                        {gap.recommendation}
                      </p>
                    </div>
                    <div className="rounded-[20px] border border-line bg-black/18 p-4">
                      <p className="text-xs uppercase tracking-[0.22em] text-muted">
                        Impact / effort
                      </p>
                      <p className="mt-3 text-sm leading-7 text-foreground">
                        {gap.impact}
                      </p>
                      <p className="mt-2 text-sm leading-7 text-muted">
                        Effort estimé : {gap.effort}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>

        <aside className="grid gap-6">
          <section className="aurix-panel aurix-border rounded-[32px] p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-amber">
              Résumé exécutif
            </p>
            <p className="mt-4 text-sm leading-7 text-muted">
              {audit.report.executiveSummary}
            </p>
            <div className="mt-6 grid gap-3">
              {audit.report.strengths.map((strength) => (
                <div
                  key={strength}
                  className="rounded-[20px] border border-line bg-black/15 p-4 text-sm leading-7 text-muted"
                >
                  {strength}
                </div>
              ))}
            </div>
          </section>

          <section className="aurix-panel aurix-border rounded-[32px] p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-amber">
              Plan d’action
            </p>
            <div className="mt-6 grid gap-4">
              {audit.nextActions.map((action) => (
                <article
                  key={action.label}
                  className="rounded-[24px] border border-line bg-black/15 p-4"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded-full border border-line bg-white/5 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">
                      {action.priority}
                    </span>
                    <span className="text-xs uppercase tracking-[0.2em] text-muted">
                      {action.dueLabel}
                    </span>
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-foreground">
                    {action.label}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-muted">
                    Responsable conseillé : {action.owner}
                  </p>
                </article>
              ))}
            </div>
          </section>

          <section className="aurix-panel aurix-border rounded-[32px] p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-amber">
              Export
            </p>
            <p className="mt-4 text-sm leading-7 text-muted">
              Téléchargez le rapport ou préremplissez un e-mail de partage pour le
              client, la direction ou l’auditeur.
            </p>
            <div className="mt-6 grid gap-3">
              <a
                href={`/api/audits/${audit.slug}/report`}
                className="inline-flex justify-center rounded-[16px] bg-amber px-5 py-3 text-sm font-semibold text-[#140f08] shadow-[0_10px_40px_rgba(237,181,93,0.24)] hover:-translate-y-0.5 hover:bg-amber-strong"
              >
                Télécharger le PDF
              </a>
              <a
                href={emailHref}
                className="inline-flex justify-center rounded-[16px] border border-line-strong bg-panel/60 px-5 py-3 text-sm font-semibold text-foreground hover:-translate-y-0.5 hover:border-amber/50 hover:bg-panel-strong"
              >
                Préparer l’e-mail
              </a>
              <Link
                href="/workspace/new"
                className="inline-flex justify-center rounded-[16px] border border-line-strong bg-panel/60 px-5 py-3 text-sm font-semibold text-foreground hover:-translate-y-0.5 hover:border-amber/50 hover:bg-panel-strong"
              >
                Lancer une autre analyse
              </Link>
            </div>
            <p className="mt-4 text-xs leading-6 text-muted">
              Source : {audit.report.sourceLabel}
            </p>
          </section>
        </aside>
      </div>
    </WorkspaceShell>
  );
}
