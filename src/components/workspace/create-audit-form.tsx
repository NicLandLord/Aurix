"use client";

import { useState } from "react";
import Link from "next/link";
import { frameworkOptions, type FrameworkId } from "@/lib/audits";

const initialFramework: FrameworkId = frameworkOptions[0]?.id ?? "soc2";

export function CreateAuditForm() {
  const [company, setCompany] = useState("NovaLedger");
  const [auditName, setAuditName] = useState("SOC 2 readiness H2");
  const [framework, setFramework] = useState<FrameworkId>(initialFramework);
  const [contact, setContact] = useState("camille@novaledger.io");
  const [targetDate, setTargetDate] = useState("Fin juillet 2026");

  const selectedFramework =
    frameworkOptions.find((option) => option.id === framework) ?? frameworkOptions[0];

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(320px,0.95fr)]">
      <div className="aurix-panel aurix-border rounded-[30px] p-6 sm:p-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-amber">
              Phase 1
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-foreground">
              Créer un dossier d’audit
            </h2>
          </div>
          <span className="rounded-full border border-line bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.24em] text-muted">
            Sans persistance pour l’instant
          </span>
        </div>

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

          <label className="grid gap-2">
            <span className="text-sm font-medium text-foreground">Nom de l’audit</span>
            <input
              value={auditName}
              onChange={(event) => setAuditName(event.target.value)}
              className="rounded-[18px] border border-line bg-black/20 px-4 py-3 text-sm text-foreground outline-none placeholder:text-muted focus:border-amber/50"
              placeholder="Ex. SOC 2 readiness Q3"
            />
          </label>

          <label className="grid gap-2">
            <span className="text-sm font-medium text-foreground">Référentiel cible</span>
            <select
              value={framework}
              onChange={(event) => setFramework(event.target.value as FrameworkId)}
              className="rounded-[18px] border border-line bg-black/20 px-4 py-3 text-sm text-foreground outline-none focus:border-amber/50"
            >
              {frameworkOptions.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>

          <label className="grid gap-2">
            <span className="text-sm font-medium text-foreground">Contact principal</span>
            <input
              value={contact}
              onChange={(event) => setContact(event.target.value)}
              className="rounded-[18px] border border-line bg-black/20 px-4 py-3 text-sm text-foreground outline-none placeholder:text-muted focus:border-amber/50"
              placeholder="prenom@entreprise.com"
            />
          </label>

          <label className="grid gap-2">
            <span className="text-sm font-medium text-foreground">Date cible</span>
            <input
              value={targetDate}
              onChange={(event) => setTargetDate(event.target.value)}
              className="rounded-[18px] border border-line bg-black/20 px-4 py-3 text-sm text-foreground outline-none placeholder:text-muted focus:border-amber/50"
              placeholder="Ex. Fin juin 2026"
            />
          </label>
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/workspace"
            className="inline-flex justify-center rounded-[18px] bg-amber px-5 py-3 text-sm font-semibold text-[#140f08] shadow-[0_10px_40px_rgba(237,181,93,0.24)] hover:-translate-y-0.5 hover:bg-amber-strong"
          >
            Valider le cadrage
          </Link>
          <Link
            href="/workspace/audits/fintrust-soc2-q2"
            className="inline-flex justify-center rounded-[18px] border border-line-strong bg-panel/60 px-5 py-3 text-sm font-semibold text-foreground hover:-translate-y-0.5 hover:border-amber/50 hover:bg-panel-strong"
          >
            Voir un exemple d’audit
          </Link>
        </div>
      </div>

      <aside className="grid gap-6">
        <div className="aurix-panel aurix-border rounded-[30px] p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-amber">
            Aperçu du dossier
          </p>
          <h3 className="mt-4 text-2xl font-semibold tracking-[-0.03em] text-foreground">
            {auditName || "Nouveau dossier"}
          </h3>
          <div className="mt-6 grid gap-4 text-sm leading-7 text-muted">
            <p>
              <span className="text-foreground">Entreprise :</span> {company || "À définir"}
            </p>
            <p>
              <span className="text-foreground">Framework :</span>{" "}
              {selectedFramework.label}
            </p>
            <p>
              <span className="text-foreground">Contact :</span> {contact || "À définir"}
            </p>
            <p>
              <span className="text-foreground">Date cible :</span>{" "}
              {targetDate || "À définir"}
            </p>
          </div>
        </div>

        <div className="aurix-panel aurix-border rounded-[30px] p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-amber">
            Étape suivante
          </p>
          <h3 className="mt-4 text-xl font-semibold text-foreground">
            Intake documentaire
          </h3>
          <p className="mt-4 text-sm leading-7 text-muted">
            Dès la phase 2, ce dossier recevra les politiques, procédures,
            questionnaires et preuves techniques à analyser.
          </p>
          <ul className="mt-6 space-y-3 text-sm leading-7 text-muted">
            <li>Importer les politiques existantes</li>
            <li>Associer les pièces à un référentiel cible</li>
            <li>Suivre les documents manquants avant l’analyse IA</li>
          </ul>
        </div>

        <div className="aurix-panel aurix-border rounded-[30px] p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-amber">
            Pourquoi ce wedge
          </p>
          <p className="mt-4 text-sm leading-7 text-muted">
            On commence par un flux étroit et crédible : cadrer un audit et
            préparer les documents. C’est la base qui permettra ensuite
            l’analyse IA, le plan de remédiation et les connecteurs enterprise.
          </p>
        </div>
      </aside>
    </div>
  );
}
