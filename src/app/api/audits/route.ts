import { NextResponse } from "next/server";
import { insertAudit } from "@/lib/audit-store";
import { buildAuditRecord } from "@/lib/assessment-engine";
import { getCurrentUser } from "@/lib/auth";
import { mvpFrameworkOptions, type AuditIntake, type FrameworkId } from "@/lib/audits";
import { assessmentQuestions } from "@/lib/questionnaire";

function isFrameworkId(value: string): value is FrameworkId {
  return mvpFrameworkOptions.some((framework) => framework.id === value);
}

function validateIntake(payload: Partial<AuditIntake>) {
  if (!payload.company?.trim()) {
    return "Le nom de l’entreprise est requis.";
  }

  if (!payload.contactName?.trim()) {
    return "Le contact principal est requis.";
  }

  if (!payload.contactEmail?.includes("@")) {
    return "Une adresse e-mail valide est requise.";
  }

  if (!payload.role?.trim()) {
    return "Le rôle du contact est requis.";
  }

  if (!payload.industry?.trim()) {
    return "Le secteur d’activité est requis.";
  }

  if (!payload.employeeRange?.trim()) {
    return "La taille d’équipe est requise.";
  }

  if (!payload.infrastructure?.trim()) {
    return "Le contexte d’infrastructure est requis.";
  }

  if (!payload.targetDate?.trim()) {
    return "L’échéance cible est requise.";
  }

  if (!payload.framework || !isFrameworkId(payload.framework)) {
    return "Le framework sélectionné n’est pas supporté par ce MVP.";
  }

  if (!payload.answers) {
    return "Les réponses au questionnaire sont manquantes.";
  }

  for (const question of assessmentQuestions) {
    const value = payload.answers[question.id];

    if (!value || !["yes", "partial", "planned", "no"].includes(value)) {
      return `La question “${question.prompt}” doit recevoir une réponse.`;
    }
  }

  return null;
}

export async function POST(request: Request) {
  const user = await getCurrentUser();

  if (!user) {
    return NextResponse.json(
      { error: "Connectez-vous pour lancer une analyse." },
      { status: 401 },
    );
  }

  const payload = (await request.json()) as Partial<AuditIntake>;
  const error = validateIntake(payload);

  if (error) {
    return NextResponse.json({ error }, { status: 400 });
  }

  const intake: AuditIntake = {
    company: payload.company!.trim(),
    contactName: payload.contactName!.trim(),
    contactEmail: payload.contactEmail!.trim().toLowerCase(),
    role: payload.role!.trim(),
    industry: payload.industry!.trim(),
    employeeRange: payload.employeeRange!.trim(),
    infrastructure: payload.infrastructure!.trim(),
    targetDate: payload.targetDate!.trim(),
    framework: payload.framework!,
    notes: payload.notes?.trim() ?? "",
    answers: payload.answers!,
  };

  try {
    const audit = await buildAuditRecord({
      intake,
      userId: user.id,
    });

    await insertAudit(audit);

    return NextResponse.json({
      slug: audit.slug,
    });
  } catch (error) {
    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "L'analyse n'a pas pu être enregistrée sur ce déploiement.",
      },
      { status: 503 },
    );
  }
}
