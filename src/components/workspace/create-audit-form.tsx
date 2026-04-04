"use client";

import { startTransition, useState } from "react";
import { useRouter } from "next/navigation";
import {
  getFrameworkById,
  mvpFrameworkOptions,
  type FrameworkId,
} from "@/lib/audits";
import {
  assessmentQuestions,
  questionnaireSections,
  readinessOptions,
} from "@/lib/questionnaire";

type CreateAuditFormProps = {
  initialContactName: string;
  initialContactEmail: string;
};

const employeeRanges = [
  "1 à 10",
  "11 à 50",
  "51 à 200",
  "201 à 500",
  "500+",
];

const infrastructures = [
  "SaaS sur AWS / GCP / Azure",
  "Application on-premise ou hybride",
  "Fintech / API avec données sensibles",
  "Healthtech / données réglementées",
  "Marketplace / multi-tenant",
];

export function CreateAuditForm({
  initialContactName,
  initialContactEmail,
}: CreateAuditFormProps) {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);
  const [company, setCompany] = useState("NovaLedger");
  const [contactName, setContactName] = useState(initialContactName);
  const [contactEmail, setContactEmail] = useState(initialContactEmail);
  const [role, setRole] = useState("CEO / Founder");
  const [industry, setIndustry] = useState("Fintech B2B");
  const [employeeRange, setEmployeeRange] = useState(employeeRanges[1] ?? "11 à 50");
  const [infrastructure, setInfrastructure] = useState(
    infrastructures[0] ?? "SaaS sur AWS / GCP / Azure",
  );
  const [framework, setFramework] = useState<FrameworkId>("soc2");
  const [targetDate, setTargetDate] = useState("Audit visé sous 90 jours");
  const [notes, setNotes] = useState(
    "Nous avons déjà le MFA et quelques politiques, mais pas de vraie revue d’accès ni de plan d’incident testé.",
  );
  const [answers, setAnswers] = useState<Record<string, string>>(
    Object.fromEntries(assessmentQuestions.map((question) => [question.id, "partial"])),
  );
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const activeSection = questionnaireSections[currentStep];
  const selectedFramework = getFrameworkById(framework);
  const progress = Math.round(((currentStep + 1) / questionnaireSections.length) * 100);
  const criticalWeaknessCount = assessmentQuestions.filter((question) => {
    const value = answers[question.id];
    return value === "no" || value === "planned";
  }).length;

  function updateAnswer(questionId: string, value: string) {
    setAnswers((current) => ({
      ...current,
      [questionId]: value,
    }));
  }

  function validateCurrentStep() {
    if (activeSection.id === "company") {
      if (!company.trim()) {
        return "Le nom de l’entreprise est requis.";
      }

      if (!contactName.trim()) {
        return "Le contact principal est requis.";
      }

      if (!contactEmail.includes("@")) {
        return "Une adresse e-mail valide est requise.";
      }

      if (!role.trim() || !industry.trim() || !targetDate.trim()) {
        return "Complétez le contexte de l’audit avant de continuer.";
      }

      return null;
    }

    for (const questionId of activeSection.questionIds) {
      if (!answers[questionId]) {
        return "Répondez à toutes les questions de cette étape.";
      }
    }

    return null;
  }

  function goToNextStep() {
    const validationError = validateCurrentStep();

    if (validationError) {
      setError(validationError);
      return;
    }

    setError(null);
    setCurrentStep((step) => Math.min(step + 1, questionnaireSections.length - 1));
  }

  function goToPreviousStep() {
    setError(null);
    setCurrentStep((step) => Math.max(step - 1, 0));
  }

  async function handleSubmit() {
    const validationError = validateCurrentStep();

    if (validationError) {
      setError(validationError);
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      const response = await fetch("/api/audits", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          company,
          contactName,
          contactEmail,
          role,
          industry,
          employeeRange,
          infrastructure,
          targetDate,
          framework,
          notes,
          answers,
        }),
      });

      const payload = (await response.json()) as { error?: string; slug?: string };

      if (!response.ok || !payload.slug) {
        throw new Error(payload.error ?? "La génération du rapport a échoué.");
      }

      startTransition(() => {
        router.push(`/workspace/audits/${payload.slug}`);
      });
    } catch (submissionError) {
      setError(
        submissionError instanceof Error
          ? submissionError.message
          : "La génération du rapport a échoué.",
      );
      setIsSubmitting(false);
    }
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,1.08fr)_380px]">
      <div className="aurix-panel aurix-border rounded-[30px] p-6 sm:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-amber">
              MVP readiness
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-foreground">
              Questionnaire de readiness
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-muted">
              Répondez au questionnaire en 5 étapes. Aurix calcule ensuite un score,
              identifie les écarts prioritaires et génère un rapport exploitable.
            </p>
          </div>
          <div className="min-w-[180px]">
            <div className="flex items-center justify-between text-xs uppercase tracking-[0.22em] text-muted">
              <span>
                Étape {currentStep + 1}/{questionnaireSections.length}
              </span>
              <span>{progress}%</span>
            </div>
            <div className="mt-3 h-2 rounded-full bg-white/8">
              <div
                className="h-2 rounded-full bg-gradient-to-r from-amber to-amber-strong"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {questionnaireSections.map((section, index) => (
            <button
              key={section.id}
              type="button"
              onClick={() => setCurrentStep(index)}
              className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] ${
                index === currentStep
                  ? "bg-amber text-[#140f08]"
                  : "border border-line bg-black/10 text-muted"
              }`}
            >
              {section.title}
            </button>
          ))}
        </div>

        <section className="mt-8 rounded-[28px] border border-line bg-black/12 p-5 sm:p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-amber">
            {activeSection.title}
          </p>
          <h3 className="mt-4 text-2xl font-semibold tracking-[-0.03em] text-foreground">
            {activeSection.description}
          </h3>

          {activeSection.id === "company" ? (
            <div className="mt-8 grid gap-5">
              <label className="grid gap-2">
                <span className="text-sm font-medium text-foreground">Entreprise</span>
                <input
                  value={company}
                  onChange={(event) => setCompany(event.target.value)}
                  className="rounded-[18px] border border-line bg-black/20 px-4 py-3 text-sm text-foreground outline-none placeholder:text-muted focus:border-amber/50"
                  placeholder="Ex. FinTrust"
                />
              </label>

              <div className="grid gap-5 md:grid-cols-2">
                <label className="grid gap-2">
                  <span className="text-sm font-medium text-foreground">Contact principal</span>
                  <input
                    value={contactName}
                    onChange={(event) => setContactName(event.target.value)}
                    className="rounded-[18px] border border-line bg-black/20 px-4 py-3 text-sm text-foreground outline-none placeholder:text-muted focus:border-amber/50"
                    placeholder="Ex. Camille Laurent"
                  />
                </label>

                <label className="grid gap-2">
                  <span className="text-sm font-medium text-foreground">E-mail</span>
                  <input
                    type="email"
                    value={contactEmail}
                    onChange={(event) => setContactEmail(event.target.value)}
                    className="rounded-[18px] border border-line bg-black/20 px-4 py-3 text-sm text-foreground outline-none placeholder:text-muted focus:border-amber/50"
                    placeholder="camille@entreprise.com"
                  />
                </label>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <label className="grid gap-2">
                  <span className="text-sm font-medium text-foreground">Rôle</span>
                  <input
                    value={role}
                    onChange={(event) => setRole(event.target.value)}
                    className="rounded-[18px] border border-line bg-black/20 px-4 py-3 text-sm text-foreground outline-none placeholder:text-muted focus:border-amber/50"
                    placeholder="CEO / CTO / Compliance lead"
                  />
                </label>

                <label className="grid gap-2">
                  <span className="text-sm font-medium text-foreground">Secteur</span>
                  <input
                    value={industry}
                    onChange={(event) => setIndustry(event.target.value)}
                    className="rounded-[18px] border border-line bg-black/20 px-4 py-3 text-sm text-foreground outline-none placeholder:text-muted focus:border-amber/50"
                    placeholder="Fintech, SaaS B2B, Healthtech..."
                  />
                </label>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <label className="grid gap-2">
                  <span className="text-sm font-medium text-foreground">Taille d’équipe</span>
                  <select
                    value={employeeRange}
                    onChange={(event) => setEmployeeRange(event.target.value)}
                    className="rounded-[18px] border border-line bg-black/20 px-4 py-3 text-sm text-foreground outline-none focus:border-amber/50"
                  >
                    {employeeRanges.map((range) => (
                      <option key={range} value={range}>
                        {range}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="grid gap-2">
                  <span className="text-sm font-medium text-foreground">Framework cible</span>
                  <select
                    value={framework}
                    onChange={(event) => setFramework(event.target.value as FrameworkId)}
                    className="rounded-[18px] border border-line bg-black/20 px-4 py-3 text-sm text-foreground outline-none focus:border-amber/50"
                  >
                    {mvpFrameworkOptions.map((option) => (
                      <option key={option.id} value={option.id}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <label className="grid gap-2">
                  <span className="text-sm font-medium text-foreground">Infrastructure</span>
                  <select
                    value={infrastructure}
                    onChange={(event) => setInfrastructure(event.target.value)}
                    className="rounded-[18px] border border-line bg-black/20 px-4 py-3 text-sm text-foreground outline-none focus:border-amber/50"
                  >
                    {infrastructures.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="grid gap-2">
                  <span className="text-sm font-medium text-foreground">Échéance cible</span>
                  <input
                    value={targetDate}
                    onChange={(event) => setTargetDate(event.target.value)}
                    className="rounded-[18px] border border-line bg-black/20 px-4 py-3 text-sm text-foreground outline-none placeholder:text-muted focus:border-amber/50"
                    placeholder="Ex. Audit visé sous 90 jours"
                  />
                </label>
              </div>

              <label className="grid gap-2">
                <span className="text-sm font-medium text-foreground">Contexte libre</span>
                <textarea
                  value={notes}
                  onChange={(event) => setNotes(event.target.value)}
                  rows={5}
                  className="rounded-[18px] border border-line bg-black/20 px-4 py-3 text-sm leading-7 text-foreground outline-none placeholder:text-muted focus:border-amber/50"
                  placeholder="Décrivez vos points forts, blocages ou échéances commerciales."
                />
              </label>
            </div>
          ) : (
            <div className="mt-8 grid gap-5">
              {activeSection.questionIds.map((questionId) => {
                const question = assessmentQuestions.find((item) => item.id === questionId);

                if (!question) {
                  return null;
                }

                return (
                  <article
                    key={question.id}
                    className="rounded-[24px] border border-line bg-black/18 p-5"
                  >
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div className="max-w-2xl">
                        <h4 className="text-lg font-semibold text-foreground">
                          {question.prompt}
                        </h4>
                        <p className="mt-3 text-sm leading-7 text-muted">
                          {question.helper}
                        </p>
                      </div>
                      <span className="rounded-full border border-line bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.22em] text-muted">
                        {question.priority}
                      </span>
                    </div>

                    <div className="mt-5 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
                      {readinessOptions.map((option) => {
                        const isActive = answers[question.id] === option.value;

                        return (
                          <button
                            key={option.value}
                            type="button"
                            onClick={() => updateAnswer(question.id, option.value)}
                            className={`rounded-[20px] border px-4 py-4 text-left ${
                              isActive
                                ? "border-amber/70 bg-[#edb55d14] shadow-[0_0_0_1px_rgba(237,181,93,0.18)]"
                                : "border-line bg-black/12"
                            }`}
                          >
                            <p className="text-sm font-semibold text-foreground">
                              {option.label}
                            </p>
                            <p className="mt-2 text-xs leading-6 text-muted">
                              {option.description}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {error ? (
          <div className="mt-6 rounded-[22px] border border-[#ffb4a633] bg-[#ffb4a610] px-4 py-3 text-sm leading-7 text-[#ffd6cc]">
            {error}
          </div>
        ) : null}

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-between">
          <button
            type="button"
            onClick={goToPreviousStep}
            disabled={currentStep === 0 || isSubmitting}
            className="inline-flex justify-center rounded-[18px] border border-line-strong bg-panel/60 px-5 py-3 text-sm font-semibold text-foreground disabled:cursor-not-allowed disabled:opacity-40"
          >
            Étape précédente
          </button>

          {currentStep === questionnaireSections.length - 1 ? (
            <button
              type="button"
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="inline-flex justify-center rounded-[18px] bg-amber px-5 py-3 text-sm font-semibold text-[#140f08] shadow-[0_10px_40px_rgba(237,181,93,0.24)] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? "Génération du rapport..." : "Générer le rapport"}
            </button>
          ) : (
            <button
              type="button"
              onClick={goToNextStep}
              className="inline-flex justify-center rounded-[18px] bg-amber px-5 py-3 text-sm font-semibold text-[#140f08] shadow-[0_10px_40px_rgba(237,181,93,0.24)]"
            >
              Continuer
            </button>
          )}
        </div>
      </div>

      <aside className="grid gap-6">
        <div className="aurix-panel aurix-border rounded-[30px] p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-amber">
            Portée
          </p>
          <h3 className="mt-4 text-2xl font-semibold tracking-[-0.03em] text-foreground">
            {selectedFramework?.label}
          </h3>
          <p className="mt-4 text-sm leading-7 text-muted">
            {selectedFramework?.description}
          </p>
          <p className="mt-4 text-sm leading-7 text-muted">
            Le rapport mettra l’accent sur {selectedFramework?.readinessLanguage.toLowerCase()}.
          </p>
        </div>

        <div className="aurix-panel aurix-border rounded-[30px] p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-amber">
            Sortie client
          </p>
          <ul className="mt-5 space-y-3 text-sm leading-7 text-muted">
            <li>Score global de readiness et détail par domaine</li>
            <li>Écarts priorisés avec impact et effort de traitement</li>
            <li>Plan d’action 30 / 60 / 90 jours</li>
            <li>Export PDF et partage par e-mail</li>
          </ul>
        </div>

        <div className="aurix-panel aurix-border rounded-[30px] p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-amber">
            Signal actuel
          </p>
          <p className="mt-4 text-4xl font-semibold tracking-[-0.04em] text-foreground">
            {criticalWeaknessCount}
          </p>
          <p className="mt-3 text-sm leading-7 text-muted">
            réponses encore faibles ou non déployées sur le questionnaire. Cela ne
            remplace pas le score final, mais donne un aperçu du niveau de friction attendu.
          </p>
        </div>
      </aside>
    </div>
  );
}
