import { randomUUID } from "node:crypto";
import type {
  AuditAction,
  AuditIntake,
  AuditRecord,
  CategoryScore,
  FrameworkId,
  GapItem,
  Priority,
} from "@/lib/audits";
import {
  assessmentCategories,
  getFrameworkById,
  getPriorityRank,
} from "@/lib/audits";
import {
  assessmentQuestions,
  getOptionByValue,
  getQuestionById,
} from "@/lib/questionnaire";

type GeneratedReportPayload = {
  executiveSummary: string;
  strengths: string[];
  gaps: Array<{
    id: string;
    title: string;
    priority: Priority;
    category: string;
    description: string;
    recommendation: string;
    impact: string;
    effort: "Faible" | "Moyen" | "Élevé";
  }>;
  nextActions: Array<{
    label: string;
    owner: string;
    dueLabel: string;
    priority: Priority;
  }>;
  categoryNarratives: Array<{
    id: string;
    label: string;
    score: number;
    summary: string;
  }>;
  emailSubject: string;
  emailBody: string;
};

type BuildAuditParams = {
  intake: AuditIntake;
  userId: string;
};

const reportSchema = {
  type: "object",
  additionalProperties: false,
  required: [
    "executiveSummary",
    "strengths",
    "gaps",
    "nextActions",
    "categoryNarratives",
    "emailSubject",
    "emailBody",
  ],
  properties: {
    executiveSummary: { type: "string" },
    strengths: {
      type: "array",
      items: { type: "string" },
      minItems: 3,
      maxItems: 5,
    },
    gaps: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        required: [
          "id",
          "title",
          "priority",
          "category",
          "description",
          "recommendation",
          "impact",
          "effort",
        ],
        properties: {
          id: { type: "string" },
          title: { type: "string" },
          priority: { type: "string", enum: ["Critique", "Élevée", "Moyenne"] },
          category: { type: "string" },
          description: { type: "string" },
          recommendation: { type: "string" },
          impact: { type: "string" },
          effort: { type: "string", enum: ["Faible", "Moyen", "Élevé"] },
        },
      },
      minItems: 3,
      maxItems: 6,
    },
    nextActions: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        required: ["label", "owner", "dueLabel", "priority"],
        properties: {
          label: { type: "string" },
          owner: { type: "string" },
          dueLabel: { type: "string" },
          priority: { type: "string", enum: ["Critique", "Élevée", "Moyenne"] },
        },
      },
      minItems: 3,
      maxItems: 5,
    },
    categoryNarratives: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        required: ["id", "label", "score", "summary"],
        properties: {
          id: { type: "string" },
          label: { type: "string" },
          score: { type: "number" },
          summary: { type: "string" },
        },
      },
      minItems: 6,
      maxItems: 6,
    },
    emailSubject: { type: "string" },
    emailBody: { type: "string" },
  },
} as const;

function slugify(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function formatRelativeDate(date: Date) {
  return new Intl.DateTimeFormat("fr-FR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(date);
}

function getFrameworkFocus(framework: FrameworkId) {
  const selectedFramework = getFrameworkById(framework);
  return selectedFramework?.readinessLanguage ?? "contrôles sécurité et conformité clés";
}

function getOptionScore(answer: string) {
  return getOptionByValue(answer)?.score ?? 0;
}

function getPriorityFromScore(score: number, priority: Priority) {
  if (score <= 20) {
    return priority === "Moyenne" ? "Élevée" : priority;
  }

  if (score <= 45) {
    return priority;
  }

  return "Moyenne";
}

function getEffortFromWeight(weight: number): "Faible" | "Moyen" | "Élevé" {
  if (weight >= 1.25) {
    return "Élevé";
  }

  if (weight >= 1.05) {
    return "Moyen";
  }

  return "Faible";
}

function getReadinessLabel(score: number) {
  if (score >= 80) {
    return "Prêt à accélérer";
  }

  if (score >= 65) {
    return "Trajectoire crédible";
  }

  if (score >= 45) {
    return "Fondations à consolider";
  }

  return "Risque élevé";
}

function getCategorySummary(label: string, score: number) {
  if (score >= 80) {
    return `${label} est déjà bien cadré, avec peu d’angles morts prioritaires à traiter.`;
  }

  if (score >= 60) {
    return `${label} est en place mais reste trop hétérogène pour soutenir sereinement un audit exigeant.`;
  }

  if (score >= 40) {
    return `${label} repose sur quelques briques utiles, mais il manque encore des pratiques démontrables et répétables.`;
  }

  return `${label} constitue aujourd’hui une zone de fragilité majeure qui risque de bloquer la readiness globale.`;
}

function buildDeterministicAnalysis(intake: AuditIntake) {
  const scoredQuestions = assessmentQuestions.map((question) => {
    const answer = intake.answers[question.id] ?? "no";
    const score = getOptionScore(answer);

    return {
      question,
      score,
    };
  });

  const categoryScores: CategoryScore[] = assessmentCategories.map((category) => {
    const matchingQuestions = scoredQuestions.filter(
      (item) => item.question.category === category.id,
    );

    const weightedTotal = matchingQuestions.reduce(
      (sum, item) => sum + item.score * item.question.weight,
      0,
    );
    const weightTotal = matchingQuestions.reduce(
      (sum, item) => sum + item.question.weight,
      0,
    );
    const score = weightTotal === 0 ? 0 : Math.round(weightedTotal / weightTotal);

    return {
      id: category.id,
      label: category.label,
      score,
      summary: getCategorySummary(category.label, score),
    };
  });

  const overallScore = Math.round(
    categoryScores.reduce((sum, category) => sum + category.score, 0) /
      categoryScores.length,
  );

  const sortedWeaknesses = scoredQuestions
    .slice()
    .sort((left, right) => left.score - right.score || right.question.weight - left.question.weight);

  const gaps: GapItem[] = sortedWeaknesses.slice(0, 5).map(({ question, score }) => ({
    id: question.id,
    title: question.prompt,
    priority: getPriorityFromScore(score, question.priority),
    category: question.category,
    description:
      score === 0
        ? `Le contrôle n’est pas en place aujourd’hui. ${question.impact}`
        : `Le contrôle existe partiellement mais reste insuffisant pour une vraie readiness. ${question.impact}`,
    recommendation: question.recommendation,
    impact: question.impact,
    effort: getEffortFromWeight(question.weight),
  }));

  gaps.sort((left, right) => getPriorityRank(right.priority) - getPriorityRank(left.priority));

  const strengths = scoredQuestions
    .slice()
    .sort((left, right) => right.score - left.score)
    .slice(0, 3)
    .map(({ question, score }) =>
      score >= 80
        ? `Point solide sur “${question.prompt.toLowerCase()}”.`
        : `Vous avez déjà amorcé une base crédible sur “${question.prompt.toLowerCase()}”.`,
    );

  const weakestCategories = categoryScores.slice().sort((left, right) => left.score - right.score);
  const focusAreas = weakestCategories.slice(0, 2).map((category) => category.label.toLowerCase());
  const frameworkLabel = getFrameworkById(intake.framework)?.label ?? intake.framework.toUpperCase();

  const executiveSummary = `${intake.company} affiche un niveau de readiness de ${overallScore}% sur ${frameworkLabel}. Les principaux écarts se concentrent sur ${focusAreas.join(" et ")}, ce qui limite aujourd’hui la capacité à démontrer un dispositif de contrôle cohérent. Le socle existe, mais il doit être formalisé, priorisé et mieux documenté pour passer d’une posture intuitive à une posture audit-ready.`;

  const nextActions: AuditAction[] = gaps.slice(0, 4).map((gap, index) => ({
    label: gap.recommendation,
    owner: index === 0 ? "Fondateur / CTO" : index === 1 ? "Security / IT" : "Équipe opérationnelle",
    dueLabel: index === 0 ? "Sous 15 jours" : index === 1 ? "Sous 30 jours" : "Sous 45 jours",
    priority: gap.priority,
  }));

  const emailSubject = `Aurix | Rapport readiness ${frameworkLabel} pour ${intake.company}`;
  const emailBody = [
    "Bonjour,",
    "",
    `Voici la synthèse readiness ${frameworkLabel} générée par Aurix pour ${intake.company}.`,
    "",
    `Score global : ${overallScore}% (${getReadinessLabel(overallScore)}).`,
    `Points d’attention : ${gaps
      .slice(0, 3)
      .map((gap) => `${gap.title} (${gap.priority})`)
      .join(", ")}.`,
    "",
    "Prochaines actions recommandées :",
    ...nextActions.slice(0, 3).map((action) => `- ${action.label}`),
    "",
    "Aurix",
  ].join("\n");

  return {
    overallScore,
    readinessLabel: getReadinessLabel(overallScore),
    categoryScores,
    gaps,
    strengths,
    nextActions,
    report: {
      executiveSummary,
      categoryNarratives: categoryScores,
      strengths,
      emailSubject,
      emailBody,
      sourceLabel: "Moteur Aurix",
    },
  };
}

async function enrichAnalysisWithAI({
  intake,
  fallback,
}: {
  intake: AuditIntake;
  fallback: ReturnType<typeof buildDeterministicAnalysis>;
}): Promise<GeneratedReportPayload | null> {
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    return null;
  }

  const model = process.env.OPENAI_MODEL ?? "gpt-5.4";
  const frameworkLabel = getFrameworkById(intake.framework)?.label ?? intake.framework.toUpperCase();

  const response = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      store: false,
      reasoning: { effort: "medium" },
      text: {
        format: {
          type: "json_schema",
          name: "aurix_compliance_report",
          strict: true,
          schema: reportSchema,
        },
      },
      instructions:
        "Tu es l'analyste principal d'Aurix. Rédige exclusivement en français de France, de façon concise, claire et exploitable par un fondateur, un CTO ou un responsable conformité. Ne donne pas de conseil juridique. Transforme les signaux fournis en plan d'action concret et crédible.",
      input: [
        {
          role: "developer",
          content:
            "Conserve les scores déjà calculés, n'invente pas de maturité absente, et privilégie des recommandations directement actionnables dans un horizon 30 à 90 jours.",
        },
        {
          role: "user",
          content: JSON.stringify(
            {
              framework: frameworkLabel,
              frameworkFocus: getFrameworkFocus(intake.framework),
              company: intake.company,
              role: intake.role,
              industry: intake.industry,
              employeeRange: intake.employeeRange,
              infrastructure: intake.infrastructure,
              targetDate: intake.targetDate,
              notes: intake.notes,
              answers: intake.answers,
              fallback,
            },
            null,
            2,
          ),
        },
      ],
    }),
  });

  if (!response.ok) {
    return null;
  }

  const payload = (await response.json()) as { output_text?: string };

  if (!payload.output_text) {
    return null;
  }

  try {
    return JSON.parse(payload.output_text) as GeneratedReportPayload;
  } catch {
    return null;
  }
}

export async function buildAuditRecord({
  intake,
  userId,
}: BuildAuditParams): Promise<AuditRecord> {
  const fallback = buildDeterministicAnalysis(intake);
  const aiPayload = await enrichAnalysisWithAI({
    intake,
    fallback,
  }).catch(() => null);

  const now = new Date();
  const createdAt = now.toISOString();
  const frameworkLabel = getFrameworkById(intake.framework)?.label ?? intake.framework.toUpperCase();
  const categoryScores = aiPayload?.categoryNarratives?.length
    ? fallback.categoryScores.map((category) => {
        const enriched = aiPayload.categoryNarratives.find((item) => item.id === category.id);

        return enriched ? { ...category, summary: enriched.summary } : category;
      })
    : fallback.categoryScores;

  const gaps = aiPayload?.gaps?.length
    ? aiPayload.gaps.map((gap) => ({
        id: gap.id,
        title: gap.title,
        priority: gap.priority,
        category: getQuestionById(gap.id)?.category ?? "governance",
        description: gap.description,
        recommendation: gap.recommendation,
        impact: gap.impact,
        effort: gap.effort,
      }))
    : fallback.gaps;

  const nextActions = aiPayload?.nextActions?.length ? aiPayload.nextActions : fallback.nextActions;
  const strengths = aiPayload?.strengths?.length ? aiPayload.strengths : fallback.strengths;
  const executiveSummary = aiPayload?.executiveSummary ?? fallback.report.executiveSummary;
  const emailSubject = aiPayload?.emailSubject ?? fallback.report.emailSubject;
  const emailBody = aiPayload?.emailBody ?? fallback.report.emailBody;

  return {
    id: randomUUID(),
    userId,
    slug: `${slugify(intake.company)}-${intake.framework}-${now.getTime().toString().slice(-6)}`,
    name: `${frameworkLabel} readiness assessment`,
    company: intake.company,
    framework: intake.framework,
    status: "action-plan",
    stage: "reporting",
    owner: intake.contactName,
    contactEmail: intake.contactEmail,
    updatedAt: `Analyse générée le ${formatRelativeDate(now)}`,
    createdAt,
    targetDate: intake.targetDate,
    score: fallback.overallScore,
    readinessLabel: fallback.readinessLabel,
    summary: executiveSummary,
    questionsAnswered: Object.keys(intake.answers).length,
    criticalGapCount: gaps.filter((gap) => gap.priority === "Critique").length,
    analysisSource: aiPayload ? "ai" : "rules",
    categoryScores,
    topGaps: gaps,
    nextActions,
    report: {
      executiveSummary,
      categoryNarratives: categoryScores,
      strengths,
      emailSubject,
      emailBody,
      sourceLabel: aiPayload ? "Analyse enrichie par IA" : "Analyse de readiness Aurix",
    },
    intake,
  };
}
