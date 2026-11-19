"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { planSchema, type PlanValues } from "@/lib/schemas";
import { primaryBtn, secondaryBtn } from "@/components/ui";

const PLANS = [
  { id: "Free", price: "$0", blurb: "Try things out" },
  { id: "Pro", price: "$9/mo", blurb: "For individuals" },
  { id: "Team", price: "$29/mo", blurb: "For small teams" },
];

export default function PlanStep({
  defaultValues,
  onNext,
  onBack,
}: {
  defaultValues?: PlanValues;
  onNext: (values: PlanValues) => void | Promise<void>;
  onBack: () => void;
}) {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<PlanValues>({
    resolver: zodResolver(planSchema),
    defaultValues: defaultValues ?? { plan: "", terms: false },
  });

  const selected = watch("plan");

  return (
    <form onSubmit={handleSubmit(onNext)} noValidate className="space-y-4">
      <fieldset className="space-y-2">
        <legend className="mb-1 text-sm font-medium">Choose a plan</legend>
        {PLANS.map((p) => (
          <label key={p.id} className="block cursor-pointer">
            <input type="radio" value={p.id} className="peer sr-only" {...register("plan")} />
            <div
              className={`flex items-center justify-between rounded-lg border px-4 py-3 peer-focus-visible:ring-2 peer-focus-visible:ring-steel ${
                selected === p.id ? "border-steel bg-white" : "border-sky"
              }`}
            >
              <div>
                <p className="font-medium">{p.id}</p>
                <p className="text-sm text-steel">{p.blurb}</p>
              </div>
              <p className="font-medium">{p.price}</p>
            </div>
          </label>
        ))}
        {errors.plan && (
          <p role="alert" className="text-sm text-coral">
            {errors.plan.message}
          </p>
        )}
      </fieldset>

      <div>
        <label className="flex items-start gap-2 text-sm">
          <input type="checkbox" className="mt-1 h-4 w-4 accent-steel" {...register("terms")} />
          <span>I agree to the terms and privacy policy</span>
        </label>
        {errors.terms && (
          <p role="alert" className="mt-1 text-sm text-coral">
            {errors.terms.message}
          </p>
        )}
      </div>

      <div className="flex justify-between pt-2">
        <button type="button" onClick={onBack} className={secondaryBtn}>
          Back
        </button>
        <button type="submit" disabled={isSubmitting} className={primaryBtn}>
          {isSubmitting ? "Creating account…" : "Create account"}
        </button>
      </div>
    </form>
  );
}