import { CreateAuditForm } from "@/components/workspace/create-audit-form";
import { WorkspaceShell } from "@/components/workspace/workspace-shell";

export default function NewAuditPage() {
  return (
    <WorkspaceShell
      eyebrow="Phase 1"
      title="Cadrer un nouvel audit avant l’intake documentaire"
      description="Cette étape fixe l’entreprise, le référentiel cible, le contact principal et l’échéance. C’est le point d’entrée du MVP avant l’arrivée du vrai flux d’upload."
    >
      <CreateAuditForm />
    </WorkspaceShell>
  );
}
