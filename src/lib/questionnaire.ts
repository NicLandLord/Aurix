import type { FrameworkId, Priority } from "@/lib/audits";

export type QuestionOptionValue = "yes" | "partial" | "planned" | "no";

export type QuestionOption = {
  value: QuestionOptionValue;
  label: string;
  description: string;
  score: number;
};

export type AssessmentQuestion = {
  id: string;
  category:
    | "governance"
    | "access-control"
    | "data-protection"
    | "monitoring"
    | "incident-response"
    | "third-party-risk";
  prompt: string;
  helper: string;
  weight: number;
  priority: Priority;
  recommendation: string;
  impact: string;
  frameworks: FrameworkId[];
};

export type QuestionnaireSection = {
  id: string;
  title: string;
  description: string;
  questionIds: string[];
};

export const readinessOptions: QuestionOption[] = [
  {
    value: "yes",
    label: "Oui, en place",
    description: "Le contrôle existe, est utilisé et peut être démontré.",
    score: 100,
  },
  {
    value: "partial",
    label: "Partiellement",
    description: "Le contrôle existe mais reste incomplet, inégal ou peu documenté.",
    score: 60,
  },
  {
    value: "planned",
    label: "Prévu",
    description: "Le sujet est identifié mais pas encore réellement déployé.",
    score: 35,
  },
  {
    value: "no",
    label: "Non",
    description: "Le contrôle n’est pas en place aujourd’hui.",
    score: 0,
  },
];

export const assessmentQuestions: AssessmentQuestion[] = [
  {
    id: "security-owner",
    category: "governance",
    prompt: "Un responsable sécurité / conformité clairement identifié pilote-t-il le sujet ?",
    helper: "Peu importe son intitulé, il faut un owner qui arbitre, suit et relance.",
    weight: 1.1,
    priority: "Élevée",
    recommendation:
      "Désignez un responsable formel pour la conformité, avec un mandat clair, un rythme de revue et des arbitrages tracés.",
    impact:
      "Sans owner explicite, les décisions sécurité restent diffuses et les plans d’action s’essoufflent rapidement.",
    frameworks: ["soc2", "iso27001", "gdpr"],
  },
  {
    id: "policy-review",
    category: "governance",
    prompt: "Vos politiques sécurité et confidentialité sont-elles revues au moins une fois par an ?",
    helper: "L’objectif est de démontrer que la documentation suit l’évolution du produit et des risques.",
    weight: 1,
    priority: "Moyenne",
    recommendation:
      "Mettez un cycle annuel de revue documentaire avec approbation, versioning et date d’effet.",
    impact:
      "Des politiques obsolètes dégradent la crédibilité de l’audit et créent un écart entre discours et pratique.",
    frameworks: ["soc2", "iso27001", "gdpr"],
  },
  {
    id: "risk-review",
    category: "governance",
    prompt: "Réalisez-vous une revue des risques sécurité / privacy de façon formalisée ?",
    helper: "Un simple registre périodiquement revu suffit pour démarrer, s’il est réellement utilisé.",
    weight: 1.2,
    priority: "Critique",
    recommendation:
      "Créez un registre de risques priorisé, revu mensuellement, avec propriétaire, traitement et statut.",
    impact:
      "Sans pilotage du risque, il devient difficile de prioriser les actions et de justifier les choix de contrôle.",
    frameworks: ["soc2", "iso27001", "gdpr"],
  },
  {
    id: "mfa",
    category: "access-control",
    prompt: "Le MFA est-il imposé sur les accès sensibles (SSO, cloud, admin, production) ?",
    helper: "Le critère clé est la couverture réelle des comptes critiques, pas seulement la disponibilité de l’option.",
    weight: 1.4,
    priority: "Critique",
    recommendation:
      "Imposez le MFA sur tous les comptes privilégiés et sur les applications cœur, puis documentez la couverture restante.",
    impact:
      "L’absence de MFA sur les accès sensibles reste l’un des écarts les plus pénalisants et les plus risqués.",
    frameworks: ["soc2", "iso27001", "gdpr"],
  },
  {
    id: "access-review",
    category: "access-control",
    prompt: "Les accès sont-ils revus périodiquement avec validation des managers ou owners ?",
    helper: "Une revue trimestrielle suffit pour un MVP si elle est réellement exécutée et tracée.",
    weight: 1.2,
    priority: "Élevée",
    recommendation:
      "Mettez en place une revue d’accès trimestrielle avec piste d’audit, approbation et suivi des écarts.",
    impact:
      "Sans revue d’accès, les droits excessifs s’accumulent et fragilisent la posture de contrôle interne.",
    frameworks: ["soc2", "iso27001", "gdpr"],
  },
  {
    id: "jml",
    category: "access-control",
    prompt: "Le processus joiner / mover / leaver est-il défini et systématiquement appliqué ?",
    helper: "Il faut couvrir arrivées, changements de rôle et départs, avec retrait d’accès prouvable.",
    weight: 1.1,
    priority: "Élevée",
    recommendation:
      "Formalisez un processus JML avec checklist, propriétaire RH/IT et retrait d’accès sous SLA à la sortie.",
    impact:
      "Les écarts JML exposent directement l’entreprise à des accès résiduels et à des comptes orphelins.",
    frameworks: ["soc2", "iso27001", "gdpr"],
  },
  {
    id: "data-inventory",
    category: "data-protection",
    prompt: "Disposez-vous d’une cartographie claire des données sensibles, systèmes et flux principaux ?",
    helper: "Pour le RGPD, cela couvre aussi les traitements, finalités et sous-traitants majeurs.",
    weight: 1.3,
    priority: "Critique",
    recommendation:
      "Établissez un inventaire simple des actifs et données sensibles, puis reliez-le aux traitements et aux owners.",
    impact:
      "Sans cartographie, la portée réelle des obligations et des contrôles reste floue.",
    frameworks: ["soc2", "iso27001", "gdpr"],
  },
  {
    id: "encryption",
    category: "data-protection",
    prompt: "Les données sensibles sont-elles chiffrées au repos et en transit sur les systèmes clés ?",
    helper: "L’important est de couvrir les bases, sauvegardes, stockage et interfaces d’administration.",
    weight: 1.2,
    priority: "Élevée",
    recommendation:
      "Documentez la couverture de chiffrement, les exceptions et les plans de traitement restants.",
    impact:
      "Une couverture de chiffrement incomplète affaiblit les contrôles de confidentialité et de résilience.",
    frameworks: ["soc2", "iso27001", "gdpr"],
  },
  {
    id: "backup-tests",
    category: "data-protection",
    prompt: "Les sauvegardes critiques sont-elles testées de manière périodique ?",
    helper: "La présence d’une sauvegarde ne suffit pas sans preuve de restauration.",
    weight: 1,
    priority: "Élevée",
    recommendation:
      "Définissez un calendrier de tests de restauration avec preuves, résultats et actions correctives.",
    impact:
      "Des sauvegardes non testées rendent la reprise incertaine en cas d’incident majeur.",
    frameworks: ["soc2", "iso27001", "gdpr"],
  },
  {
    id: "logging",
    category: "monitoring",
    prompt: "Les événements sensibles sont-ils journalisés et centralisés dans un outil exploitable ?",
    helper: "On cherche une visibilité minimale sur les accès, changements et incidents potentiels.",
    weight: 1.2,
    priority: "Élevée",
    recommendation:
      "Centralisez les logs des systèmes critiques et définissez une conservation ainsi qu’un owner d’exploitation.",
    impact:
      "Sans journalisation exploitable, la détection d’incidents et la démonstration d’efficacité sont limitées.",
    frameworks: ["soc2", "iso27001", "gdpr"],
  },
  {
    id: "vulnerability-management",
    category: "monitoring",
    prompt: "Un processus de gestion des vulnérabilités et de patching existe-t-il avec échéances ?",
    helper: "Même léger, le processus doit distinguer sévérité, SLA et suivi des exceptions.",
    weight: 1.3,
    priority: "Critique",
    recommendation:
      "Cadrez un processus mensuel de scans, priorisation CVSS, SLA de correction et registre d’exceptions.",
    impact:
      "Sans traitement structuré des vulnérabilités, la dette de sécurité devient difficile à maîtriser.",
    frameworks: ["soc2", "iso27001", "gdpr"],
  },
  {
    id: "incident-plan",
    category: "incident-response",
    prompt: "Disposez-vous d’un plan de réponse à incident formalisé et testé ?",
    helper: "Un tabletop simple vaut déjà beaucoup s’il clarifie rôles, escalade et communication.",
    weight: 1.3,
    priority: "Critique",
    recommendation:
      "Rédigez un plan d’incident opérationnel, organisez un exercice léger et capitalisez sur les écarts constatés.",
    impact:
      "Un plan non testé ralentit la réponse, augmente l’impact business et complique la communication de crise.",
    frameworks: ["soc2", "iso27001", "gdpr"],
  },
  {
    id: "bcdr",
    category: "incident-response",
    prompt: "Votre continuité d’activité / reprise est-elle documentée pour les services critiques ?",
    helper: "Le MVP peut se limiter aux dépendances vitales, RTO/RPO et séquence de reprise.",
    weight: 1,
    priority: "Moyenne",
    recommendation:
      "Formalisez les scénarios de reprise prioritaires, les dépendances et les objectifs de reprise réalistes.",
    impact:
      "L’absence de cadre de reprise crée un risque fort sur la disponibilité et les engagements clients.",
    frameworks: ["soc2", "iso27001", "gdpr"],
  },
  {
    id: "vendor-reviews",
    category: "third-party-risk",
    prompt: "Évaluez-vous les fournisseurs critiques avant onboarding puis de manière périodique ?",
    helper: "Une matrice simple par criticité et quelques contrôles obligatoires suffisent pour démarrer.",
    weight: 1.1,
    priority: "Élevée",
    recommendation:
      "Définissez une revue tiers par criticité avec questionnaire minimum, clauses et revalidation annuelle.",
    impact:
      "Les fournisseurs non évalués créent un angle mort important sur les risques de sécurité et de disponibilité.",
    frameworks: ["soc2", "iso27001", "gdpr"],
  },
  {
    id: "dpa-contracts",
    category: "third-party-risk",
    prompt: "Les contrats et annexes avec vos sous-traitants critiques couvrent-ils les obligations sécurité / confidentialité ?",
    helper: "Pour le RGPD, cela inclut particulièrement les DPA et responsabilités sur les traitements.",
    weight: 1,
    priority: "Moyenne",
    recommendation:
      "Revoyez les contrats critiques pour intégrer sécurité, notification d’incident, sous-traitance et confidentialité.",
    impact:
      "Des engagements contractuels incomplets fragilisent la conformité démontrable et la gestion des incidents tiers.",
    frameworks: ["soc2", "iso27001", "gdpr"],
  },
  {
    id: "security-training",
    category: "governance",
    prompt: "Les collaborateurs suivent-ils une sensibilisation sécurité / privacy avec suivi minimal ?",
    helper: "Le plus important est la régularité, la traçabilité et la couverture des profils clés.",
    weight: 0.9,
    priority: "Moyenne",
    recommendation:
      "Mettez en place une sensibilisation annuelle avec suivi de complétion et rappel pour les nouveaux arrivants.",
    impact:
      "Une faible sensibilisation augmente le risque humain et affaiblit la crédibilité de votre programme.",
    frameworks: ["soc2", "iso27001", "gdpr"],
  },
];

export const questionnaireSections: QuestionnaireSection[] = [
  {
    id: "company",
    title: "Contexte",
    description: "Périmètre, contact principal et échéance d’audit.",
    questionIds: [],
  },
  {
    id: "governance",
    title: "Gouvernance & organisation",
    description: "Pilotage, ownership, politiques et gestion du risque.",
    questionIds: ["security-owner", "policy-review", "risk-review", "security-training"],
  },
  {
    id: "access",
    title: "Accès & identité",
    description: "MFA, revues d’accès et processus RH / IT.",
    questionIds: ["mfa", "access-review", "jml"],
  },
  {
    id: "data",
    title: "Données & protection",
    description: "Cartographie, chiffrement et résilience des données.",
    questionIds: ["data-inventory", "encryption", "backup-tests"],
  },
  {
    id: "operations",
    title: "Opérations & réponse",
    description: "Supervision, incidents, continuité et gestion des tiers.",
    questionIds: [
      "logging",
      "vulnerability-management",
      "incident-plan",
      "bcdr",
      "vendor-reviews",
      "dpa-contracts",
    ],
  },
];

export function getQuestionById(id: string) {
  return assessmentQuestions.find((question) => question.id === id);
}

export function getOptionByValue(value: string) {
  return readinessOptions.find((option) => option.value === value);
}
