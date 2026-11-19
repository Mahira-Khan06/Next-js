"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { detailsSchema, type DetailsValues } from "@/lib/schemas";
import Field from "@/components/Field";
import { inputClass, primaryBtn, secondaryBtn } from "@/components/ui";

const ROLES = ["Student", "Developer", "Designer", "Other"];
const COUNTRIES = ["India", "United States", "United Kingdom", "Canada", "Germany", "Australia", "Other"];

export default function DetailsStep({
  defaultValues,
  onNext,
  onBack,
}: {
  defaultValues?: DetailsValues;
  onNext: (values: DetailsValues) => void;
  onBack: () => void;
}) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<DetailsValues>({
    resolver: zodResolver(detailsSchema),
    defaultValues: defaultValues ?? { username: "", role: "", country: "" },
    mode: "onTouched",
  });

  return (
    <form onSubmit={handleSubmit(onNext)} noValidate className="space-y-4">
      <Field id="username" label="Username" error={errors.username?.message}>
        <input
          id="username"
          autoComplete="username"
          aria-invalid={!!errors.username}
          className={inputClass}
          {...register("username")}
        />
      </Field>

      <Field id="role" label="I am a" error={errors.role?.message}>
        <select
          id="role"
          aria-invalid={!!errors.role}
          className={inputClass}
          {...register("role")}
        >
          <option value="">Select a role</option>
          {ROLES.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>
      </Field>

      <Field id="country" label="Country" error={errors.country?.message}>
        <select
          id="country"
          aria-invalid={!!errors.country}
          className={inputClass}
          {...register("country")}
        >
          <option value="">Select a country</option>
          {COUNTRIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </Field>

      <div className="flex justify-between pt-2">
        <button type="button" onClick={onBack} className={secondaryBtn}>
          Back
        </button>
        <button type="submit" className={primaryBtn}>
          Continue
        </button>
      </div>
    </form>
  );
}