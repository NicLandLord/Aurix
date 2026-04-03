export type AuditStage =
  | "intake"
  | "documents"
  | "analysis"
  | "remediation"
  | "reporting";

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
};

export type AuditItem = {
  label: string;
  owner: string;
  dueLabel: string;
};

export type AuditDocument = {
  category: string;
  count: number;
  status: "Collecté" | "Partiel" | "À recevoir";
};

export type GapItem = {
  title: string;
  priority: Priority;
  description: string;
};

export type AuditRecord = {
  slug: string;
  name: string;
  company: string;
  framework: FrameworkId;
  status: AuditStatus;
  stage: AuditStage;
  owner: string;
  updatedAt: string;
  score: number;
  evidenceMapped: number;
  documentsReceived: number;
  targetDate: string;
  summary: string;
  nextActions: AuditItem[];
  documentBuckets: AuditDocument[];
  topGaps: GapItem[];
};

export const frameworkOptions: FrameworkOption[] = [
  {
    id: "soc2",
    label: "SOC 2",
    shortLabel: "SOC 2",
    description: "Référentiel phare pour les éditeurs SaaS et les ventes enterprise.",
  },
  {
    id: "iso27001",
    label: "ISO 27001",
    shortLabel: "ISO",
    description: "Cadre structurant pour formaliser le SMSI et industrialiser la conformité.",
  },
  {
    id: "nist",
    label: "NIST CSF",
    shortLabel: "NIST",
    description: "Pilotage cyber orienté gouvernance, risques et amélioration continue.",
  },
  {
    id: "gdpr",
    label: "RGPD",
    shortLabel: "RGPD",
    description: "Cadre privacy pour démontrer la maîtrise des traitements et des droits.",
  },
  {
    id: "hipaa",
    label: "HIPAA",
    shortLabel: "HIPAA",
    description: "Conformité santé pour les acteurs SaaS et healthtech opérant aux États-Unis.",
  },
  {
    id: "nis2",
    label: "NIS2",
    shortLabel: "NIS2",
    description: "Exigences européennes de résilience et de gouvernance cyber renforcée.",
  },
];

export const workspaceRoadmap = [
  {
    id: "phase-1",
    title: "Phase 1",
    label: "Surface applicative",
    description:
      "Workspace, liste d’audits, création d’un audit et structure des statuts.",
  },
  {
    id: "phase-2",
    title: "Phase 2",
    label: "Intake documentaire",
    description:
      "Upload, métadonnées d’audit, frameworks cibles et suivi des pièces reçues.",
  },
  {
    id: "phase-3",
    title: "Phase 3",
    label: "Gap analysis IA",
    description:
      "Écarts, scoring, couverture de contrôles et synthèse exploitable.",
  },
  {
    id: "phase-4",
    title: "Phase 4",
    label: "Plan de remédiation",
    description:
      "Priorisation, exports, restitution direction et reporting client.",
  },
  {
    id: "phase-5",
    title: "Phase 5",
    label: "Connecteurs enterprise",
    description:
      "Drive, Notion, Jira, GitHub et opérations concierge pilotées en interne.",
  },
];

export const audits: AuditRecord[] = [
  {
    slug: "fintrust-soc2-q2",
    name: "SOC 2 readiness Q2",
    company: "FinTrust",
    framework: "soc2",
    status: "analyzing",
    stage: "analysis",
    owner: "Nadia Martin",
    updatedAt: "Mis à jour il y a 2 heures",
    score: 74,
    evidenceMapped: 118,
    documentsReceived: 24,
    targetDate: "Audit visé : 24 juin 2026",
    summary:
      "Le périmètre documentaire est presque complet. Les écarts restants se concentrent sur les accès privilégiés et la revue des fournisseurs.",
    nextActions: [
      {
        label: "Compléter la politique de gestion des accès privilégiés",
        owner: "CTO",
        dueLabel: "Sous 3 jours",
      },
      {
        label: "Documenter la revue trimestrielle des habilitations",
        owner: "Security",
        dueLabel: "Sous 5 jours",
      },
      {
        label: "Ajouter les preuves de monitoring AWS",
        owner: "Ops",
        dueLabel: "Sous 7 jours",
      },
    ],
    documentBuckets: [
      { category: "Policies", count: 9, status: "Collecté" },
      { category: "Preuves techniques", count: 8, status: "Partiel" },
      { category: "Questionnaires tiers", count: 4, status: "Collecté" },
      { category: "Procédures internes", count: 3, status: "À recevoir" },
    ],
    topGaps: [
      {
        title: "Gestion des accès privilégiés incomplète",
        priority: "Critique",
        description:
          "La procédure existe mais ne couvre pas encore les revues périodiques et l’escalade en cas d’écart.",
      },
      {
        title: "Preuves de revue fournisseurs dispersées",
        priority: "Élevée",
        description:
          "Les éléments sont présents dans plusieurs outils mais pas encore consolidés dans le dossier d’audit.",
      },
      {
        title: "Traçabilité des exceptions à formaliser",
        priority: "Moyenne",
        description:
          "Le traitement des exceptions est opéré, mais peu documenté dans les artefacts partagés.",
      },
    ],
  },
  {
    slug: "careops-iso-readiness",
    name: "ISO 27001 programme readiness",
    company: "CareOps",
    framework: "iso27001",
    status: "collecting",
    stage: "documents",
    owner: "Lucie Perrin",
    updatedAt: "Mis à jour hier",
    score: 58,
    evidenceMapped: 67,
    documentsReceived: 15,
    targetDate: "Audit visé : 8 septembre 2026",
    summary:
      "Le périmètre est posé, mais plusieurs politiques et registres doivent encore être fournis pour lancer l’analyse profonde.",
    nextActions: [
      {
        label: "Importer le registre des actifs",
        owner: "IT",
        dueLabel: "Cette semaine",
      },
      {
        label: "Consolider la politique de sauvegarde",
        owner: "Infra",
        dueLabel: "Sous 10 jours",
      },
      {
        label: "Recenser les preuves RH liées aux habilitations",
        owner: "People",
        dueLabel: "Sous 2 semaines",
      },
    ],
    documentBuckets: [
      { category: "Politiques", count: 6, status: "Partiel" },
      { category: "Inventaires", count: 2, status: "À recevoir" },
      { category: "Preuves RH", count: 3, status: "Partiel" },
      { category: "Procédures", count: 4, status: "Collecté" },
    ],
    topGaps: [
      {
        title: "Inventaire des actifs incomplet",
        priority: "Critique",
        description:
          "Le périmètre des actifs et des propriétaires n’est pas encore consolidé dans une source unique.",
      },
      {
        title: "Plan de sauvegarde non relié aux tests",
        priority: "Élevée",
        description:
          "La politique existe, mais les comptes rendus de tests restent dispersés.",
      },
      {
        title: "Revue des accès joiners/movers/leavers inégale",
        priority: "Moyenne",
        description:
          "La procédure RH couvre bien les arrivées, moins clairement les changements de rôle.",
      },
    ],
  },
];

export function getFrameworkById(id: FrameworkId) {
  return frameworkOptions.find((framework) => framework.id === id);
}

export function getAuditBySlug(slug: string) {
  return audits.find((audit) => audit.slug === slug);
}

export function getStatusLabel(status: AuditStatus) {
  switch (status) {
    case "draft":
      return "Brouillon";
    case "collecting":
      return "Collecte documentaire";
    case "analyzing":
      return "Analyse en cours";
    case "action-plan":
      return "Plan d’action prêt";
    default:
      return status;
  }
}

export function getStageLabel(stage: AuditStage) {
  switch (stage) {
    case "intake":
      return "Cadrage";
    case "documents":
      return "Documents";
    case "analysis":
      return "Analyse";
    case "remediation":
      return "Remédiation";
    case "reporting":
      return "Restitution";
    default:
      return stage;
  }
}
