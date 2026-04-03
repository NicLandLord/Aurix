import { getStageLabel, getStatusLabel, type AuditStage, type AuditStatus } from "@/lib/audits";

const statusClasses: Record<AuditStatus, string> = {
  draft: "border-white/10 bg-white/5 text-foreground/80",
  collecting: "border-[#8fb4ff33] bg-[#8fb4ff14] text-[#c9dcff]",
  analyzing: "border-[#edb55d40] bg-[#edb55d16] text-[#f6d49a]",
  "action-plan": "border-[#9fd1a040] bg-[#9fd1a014] text-[#cfe8d0]",
};

const stageClasses: Record<AuditStage, string> = {
  intake: "border-white/10 bg-white/5 text-muted",
  documents: "border-[#9dc4ff30] bg-[#9dc4ff12] text-[#d3e2ff]",
  analysis: "border-[#edb55d40] bg-[#edb55d12] text-[#f3cf8c]",
  remediation: "border-[#ffd38e38] bg-[#ffd38e10] text-[#f7ddb2]",
  reporting: "border-[#9fd1a040] bg-[#9fd1a014] text-[#d6ead7]",
};

type StatusBadgeProps =
  | {
      variant: "status";
      value: AuditStatus;
    }
  | {
      variant: "stage";
      value: AuditStage;
    };

export function StatusBadge(props: StatusBadgeProps) {
  const label =
    props.variant === "status"
      ? getStatusLabel(props.value)
      : getStageLabel(props.value);

  const className =
    props.variant === "status"
      ? statusClasses[props.value]
      : stageClasses[props.value];

  return (
    <span
      className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold tracking-[0.16em] uppercase ${className}`}
    >
      {label}
    </span>
  );
}
