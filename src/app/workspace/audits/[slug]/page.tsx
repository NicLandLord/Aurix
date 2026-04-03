import Link from "next/link";
import { notFound } from "next/navigation";
import { StatusBadge } from "@/components/workspace/status-badge";
import { WorkspaceShell } from "@/components/workspace/workspace-shell";
import { getAuditBySlug, getFrameworkById } from "@/lib/audits";

export default async function AuditDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const audit = getAuditBySlug(slug);

  if (!audit) {
    notFound();
  }

  const framework = getFrameworkById(audit.framework);

  return (
    <WorkspaceShell
      eyebrow="Dossier d’audit"
      title={audit.name}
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
                Référentiel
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
                Score actuel
              </p>
              <p className="mt-4 text-3xl font-semibold text-foreground">
                {audit.score}%
              </p>
              <p className="mt-3 text-sm leading-7 text-muted">{audit.targetDate}</p>
            </article>
            <article className="aurix-panel aurix-border rounded-[28px] p-5">
              <p className="text-xs uppercase tracking-[0.26em] text-muted">
                Pilotage
              </p>
              <p className="mt-4 text-3xl font-semibold text-foreground">
                {audit.owner}
              </p>
              <p className="mt-3 text-sm leading-7 text-muted">{audit.updatedAt}</p>
            </article>
          </section>

          <section className="aurix-panel aurix-border rounded-[32px] p-6 sm:p-7">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-amber">
                  Documents
                </p>
                <h2 className="mt-4 text-2xl font-semibold tracking-[-0.03em] text-foreground">
                  Couverture documentaire
                </h2>
              </div>
              <p className="text-sm leading-7 text-muted">
                {audit.documentsReceived} pièces déjà reçues, {audit.evidenceMapped} preuves mappées.
              </p>
            </div>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {audit.documentBuckets.map((bucket) => (
                <article
                  key={bucket.category}
                  className="rounded-[24px] border border-line bg-black/15 p-5"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-lg font-semibold text-foreground">
                        {bucket.category}
                      </h3>
                      <p className="mt-2 text-sm leading-7 text-muted">
                        {bucket.count} élément{bucket.count > 1 ? "s" : ""} suivis dans ce lot.
                      </p>
                    </div>
                    <span className="rounded-full border border-line bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.22em] text-muted">
                      {bucket.status}
                    </span>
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
                  key={gap.title}
                  className="rounded-[24px] border border-line bg-black/15 p-5"
                >
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <h3 className="text-xl font-semibold text-foreground">{gap.title}</h3>
                    <span className="rounded-full border border-line bg-[#edb55d10] px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-amber-strong">
                      {gap.priority}
                    </span>
                  </div>
                  <p className="mt-4 text-sm leading-7 text-muted">{gap.description}</p>
                </article>
              ))}
            </div>
          </section>
        </div>

        <aside className="grid gap-6">
          <section className="aurix-panel aurix-border rounded-[32px] p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-amber">
              Prochaines actions
            </p>
            <div className="mt-6 grid gap-4">
              {audit.nextActions.map((action) => (
                <article
                  key={action.label}
                  className="rounded-[24px] border border-line bg-black/15 p-4"
                >
                  <h3 className="text-base font-semibold text-foreground">
                    {action.label}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-muted">
                    Responsable : {action.owner}
                  </p>
                  <p className="text-sm leading-7 text-muted">Échéance : {action.dueLabel}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="aurix-panel aurix-border rounded-[32px] p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-amber">
              Suite du MVP
            </p>
            <p className="mt-4 text-sm leading-7 text-muted">
              À partir de cette fiche, la prochaine étape est d’ajouter le vrai
              flux d’upload et la qualification des pièces avant l’analyse IA.
            </p>
            <Link
              href="/workspace/new"
              className="mt-6 inline-flex justify-center rounded-[16px] border border-line-strong bg-panel/60 px-5 py-3 text-sm font-semibold text-foreground hover:-translate-y-0.5 hover:border-amber/50 hover:bg-panel-strong"
            >
              Créer un autre dossier
            </Link>
          </section>
        </aside>
      </div>
    </WorkspaceShell>
  );
}
