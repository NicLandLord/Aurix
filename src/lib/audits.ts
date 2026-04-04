export type AuditStage = "intake" | "analysis" | "remediation" | "reporting";

export type AuditStatus = "draft" | "collecting" | "analyzing" | "action-plan";

export type Priority = "Critique" | "Élevée" | "Moyenne";

export type FrameworkId =
  | "soc2"
  | "iso27001"
  | "nist"
  | "gdpr"
  | "hipaa"
  | "nis2";

export type FrameworkOption = {
  id: FrameworkId;
  label: string;
  shortLabel: string;
  description: string;
  readinessLanguage: string;
};

export type AssessmentCategoryId =
  | "governance"
  | "access-control"
  | "data-protection"
  | "monitoring"
  | "incident-response"
  | "third-party-risk";

export type AssessmentCategory = {
  id: AssessmentCategoryId;
  label: string;
  description: string;
};

export type CategoryScore = {
  id: AssessmentCategoryId;
  label: string;
  score: number;
  summary: string;
};

export type AuditAction = {
  label: string;
  owner: string;
  dueLabel: string;
  priority: Priority;
};

export type GapItem = {
  id: string;
  title: string;
  priority: Priority;
  category: AssessmentCategoryId;
  description: string;
  recommendation: string;
  impact: string;
  effort: "Faible" | "Moyen" | "Élevé";
};

export type AuditReport = {
  executiveSummary: string;
  categoryNarratives: CategoryScore[];
  strengths: string[];
  emailSubject: string;
  emailBody: string;
  sourceLabel: string;
};

export type AuditIntake = {
  company: string;
  contactName: string;
  contactEmail: string;
  role: string;
  industry: string;
  employeeRange: string;
  infrastructure: string;
  targetDate: string;
  framework: FrameworkId;
  notes: string;
  answers: Record<string, string>;
};

export type AuditRecord = {
  id: string;
  userId: string;
  slug: string;
  name: string;
  company: string;
  framework: FrameworkId;
  status: AuditStatus;
  stage: AuditStage;
  owner: string;
  contactEmail: string;
  updatedAt: string;
  createdAt: string;
  targetDate: string;
  score: number;
  readinessLabel: string;
  summary: string;
  questionsAnswered: number;
  criticalGapCount: number;
  analysisSource: "ai" | "rules";
  categoryScores: CategoryScore[];
  topGaps: GapItem[];
  nextActions: AuditAction[];
  report: AuditReport;
  intake: AuditIntake;
};

export const frameworkOptions: FrameworkOption[] = [
  {
    id: "soc2",
    label: "SOC 2",
    shortLabel: "SOC 2",
    description: "Référentiel phare pour les éditeurs SaaS et les ventes enterprise.",
    readinessLanguage:
      "Trust Services Criteria, preuves de contrôle, gestion des accès et gouvernance opérationnelle.",
  },
  {
    id: "iso27001",
    label: "ISO 27001",
    shortLabel: "ISO",
    description: "Cadre structurant pour formaliser le SMSI et industrialiser la conformité.",
    readinessLanguage:
      "SMSI, gestion des risques, politiques formalisées, responsabilités et amélioration continue.",
  },
  {
    id: "nist",
    label: "NIST CSF",
    shortLabel: "NIST",
    description: "Pilotage cyber orienté gouvernance, risques et amélioration continue.",
    readinessLanguage:
      "Gouvernance cyber, détection, protection, réponse et rétablissement mesurables.",
  },
  {
    id: "gdpr",
    label: "RGPD",
    shortLabel: "RGPD",
    description: "Cadre privacy pour démontrer la maîtrise des traitements et des droits.",
    readinessLanguage:
      "Base légale, registre des traitements, sécurité des données, droits des personnes et sous-traitance.",
  },
  {
    id: "hipaa",
    label: "HIPAA",
    shortLabel: "HIPAA",
    description: "Conformité santé pour les acteurs SaaS et healthtech opérant aux États-Unis.",
    readinessLanguage:
      "Protection des PHI, accès minimum nécessaire, journalisation et obligations contractuelles.",
  },
  {
    id: "nis2",
    label: "NIS2",
    shortLabel: "NIS2",
    description: "Exigences européennes de résilience et de gouvernance cyber renforcée.",
    readinessLanguage:
      "Gouvernance, continuité, gestion de crise, sécurité de la chaîne d’approvisionnement et résilience.",
  },
];

export const mvpFrameworkOptions = frameworkOptions.filter((framework) =>
  ["soc2", "iso27001", "gdpr"].includes(framework.id),
);

export const assessmentCategories: AssessmentCategory[] = [
  {
    id: "governance",
    label: "Gouvernance",
    description: "Pilotage sécurité, politiques, ownership et gestion du risque.",
  },
  {
    id: "access-control",
    label: "Contrôle d’accès",
    description: "MFA, revues d’accès, moindre privilège et cycle JML.",
  },
  {
    id: "data-protection",
    label: "Protection des données",
    description: "Cartographie, chiffrement, sauvegardes et conservation.",
  },
  {
    id: "monitoring",
    label: "Détection & surveillance",
    description: "Logs, alerting, vulnérabilités et supervision des changements.",
  },
  {
    id: "incident-response",
    label: "Réponse à incident",
    description: "Préparation, test, escalade, reprise et communication.",
  },
  {
    id: "third-party-risk",
    label: "Tiers & continuité",
    description: "Revues fournisseurs, clauses, dépendances critiques et résilience.",
  },
];

export const workspaceRoadmap = [
  {
    id: "phase-1",
    title: "Phase 1",
    label: "Questionnaire live",
    description:
      "Collecter les réponses clés sur la posture de sécurité, le périmètre et les processus.",
  },
  {
    id: "phase-2",
    title: "Phase 2",
    label: "Gap analysis IA",
    description:
      "Transformer les réponses en score, écarts priorisés et narration exploitable.",
  },
  {
    id: "phase-3",
    title: "Phase 3",
    label: "Restitution client",
    description:
      "Dashboard, plan d’action, export PDF et partage par e-mail.",
  },
  {
    id: "phase-4",
    title: "Phase 4",
    label: "Preuves documentaires",
    description:
      "Associer des politiques et artefacts aux écarts identifiés pour accélérer la remédiation.",
  },
];

export function getFrameworkById(id: FrameworkId) {
  return frameworkOptions.find((framework) => framework.id === id);
}

export function getStatusLabel(status: AuditStatus) {
  switch (status) {
    case "draft":
      return "Brouillon";
    case "collecting":
      return "Questionnaire";
    case "analyzing":
      return "Analyse en cours";
    case "action-plan":
      return "Restitution prête";
    default:
      return status;
  }
}

export function getStageLabel(stage: AuditStage) {
  switch (stage) {
    case "intake":
      return "Intake";
    case "analysis":
      return "Analyse";
    case "remediation":
      return "Remédiation";
    case "reporting":
      return "Rapport";
    default:
      return stage;
  }
}

export function getPriorityRank(priority: Priority) {
  switch (priority) {
    case "Critique":
      return 3;
    case "Élevée":
      return 2;
    case "Moyenne":
      return 1;
    default:
      return 0;
  }
}
