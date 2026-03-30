import { IocSubmissionForm } from "./IocSubmissionForm";

export default function ManualSubmissionPage() {
  return (
    <div className="space-y-4">
      <div>
        <h1 className="font-display text-2xl font-bold tracking-tight text-ink-bright">
          Manual IoC Submission
        </h1>
        <p className="mt-1 max-w-3xl text-base text-ink-muted">
          Analyst-facing intake form for new indicators, confidence scoring, TLP tagging, and contextual notes before enrichment.
        </p>
      </div>
      <IocSubmissionForm />
    </div>
  );
}
