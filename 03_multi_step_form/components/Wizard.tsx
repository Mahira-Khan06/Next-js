"use client";

import { useState } from "react";
import Stepper from "@/components/Stepper";
import AccountStep from "@/components/steps/AccountStep";
import DetailsStep from "@/components/steps/DetailsStep";
import PlanStep from "@/components/steps/PlanStep";
import { primaryBtn } from "@/components/ui";
import { signupSchema, type PlanValues, type SignupData } from "@/lib/schemas";

const STEPS = ["Account", "Details", "Plan"];

export default function Wizard() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<Partial<SignupData>>({});
  const [result, setResult] = useState<SignupData | null>(null);

  const next = () => setStep((s) => s + 1);
  const back = () => setStep((s) => s - 1);

  async function finish(plan: PlanValues) {
    await new Promise((r) => setTimeout(r, 700)); // pretend to call an API
    // Final check of every step together
    const parsed = signupSchema.safeParse({ ...data, plan });
    if (parsed.success) setResult(parsed.data);
    else setStep(0);
  }

  function startOver() {
    setData({});
    setResult(null);
    setStep(0);
  }

  if (result) {
    const rows: [string, string][] = [
      ["Email", result.account.email],
      ["Username", result.details.username],
      ["Role", result.details.role],
      ["Country", result.details.country],
      ["Plan", result.plan.plan],
    ];
    return (
      <div className="w-full max-w-lg rounded-2xl border border-sky bg-white p-8">
        <h1 className="text-3xl font-semibold">Welcome, {result.account.name}</h1>
        <p className="mt-1 text-steel">Your account is ready.</p>
        <dl className="mt-6 divide-y divide-frost">
          {rows.map(([label, value]) => (
            <div key={label} className="flex justify-between py-2">
              <dt className="text-steel">{label}</dt>
              <dd className="font-medium">{value}</dd>
            </div>
          ))}
        </dl>
        <button onClick={startOver} className={`${primaryBtn} mt-6`}>
          Start over
        </button>
      </div>
    );
  }

  return (
    <div className="w-full max-w-lg rounded-2xl border border-sky bg-white p-8">
      <Stepper steps={STEPS} current={step} />

      <h1 className="mt-8 text-3xl font-semibold">
        {["Create your account", "Tell us about you", "Pick a plan"][step]}
      </h1>
      <p className="mb-6 mt-1 text-steel">
        Step {step + 1} of {STEPS.length}
      </p>

      {step === 0 && (
        <AccountStep
          defaultValues={data.account}
          onNext={(account) => {
            setData((d) => ({ ...d, account }));
            next();
          }}
        />
      )}
      {step === 1 && (
        <DetailsStep
          defaultValues={data.details}
          onBack={back}
          onNext={(details) => {
            setData((d) => ({ ...d, details }));
            next();
          }}
        />
      )}
      {step === 2 && (
        <PlanStep defaultValues={data.plan} onBack={back} onNext={finish} />
      )}
    </div>
  );
}