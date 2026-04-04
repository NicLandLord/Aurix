import { CreateAuditForm } from "@/components/workspace/create-audit-form";
import { WorkspaceShell } from "@/components/workspace/workspace-shell";
import { requireUser } from "@/lib/auth";

export default async function NewAuditPage() {
  const currentUser = await requireUser();

  return (
    <WorkspaceShell
      eyebrow="MVP produit"
      title="Lancer une analyse de readiness réelle"
      description="Ce parcours remplace la maquette initiale. Le questionnaire alimente maintenant un score, des écarts priorisés, un plan d’action et un rapport exportable."
    >
      <CreateAuditForm
        initialContactName={currentUser.name}
        initialContactEmail={currentUser.email}
      />
    </WorkspaceShell>
  );
}
