"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { accountSchema, type AccountValues } from "@/lib/schemas";
import Field from "@/components/Field";
import { inputClass, primaryBtn } from "@/components/ui";

export default function AccountStep({
  defaultValues,
  onNext,
}: {
  defaultValues?: AccountValues;
  onNext: (values: AccountValues) => void;
}) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<AccountValues>({
    resolver: zodResolver(accountSchema),
    defaultValues: defaultValues ?? { name: "", email: "", password: "", confirmPassword: "" },
    mode: "onTouched",
  });

  return (
    <form onSubmit={handleSubmit(onNext)} noValidate className="space-y-4">
      <Field id="name" label="Full name" error={errors.name?.message}>
        <input
          id="name"
          autoComplete="name"
          aria-invalid={!!errors.name}
          className={inputClass}
          {...register("name")}
        />
      </Field>

      <Field id="email" label="Email" error={errors.email?.message}>
        <input
          id="email"
          type="email"
          autoComplete="email"
          aria-invalid={!!errors.email}
          className={inputClass}
          {...register("email")}
        />
      </Field>

      <Field id="password" label="Password" error={errors.password?.message}>
        <input
          id="password"
          type="password"
          autoComplete="new-password"
          aria-invalid={!!errors.password}
          className={inputClass}
          {...register("password")}
        />
      </Field>

      <Field id="confirmPassword" label="Confirm password" error={errors.confirmPassword?.message}>
        <input
          id="confirmPassword"
          type="password"
          autoComplete="new-password"
          aria-invalid={!!errors.confirmPassword}
          className={inputClass}
          {...register("confirmPassword")}
        />
      </Field>

      <div className="flex justify-end pt-2">
        <button type="submit" className={primaryBtn}>
          Continue
        </button>
      </div>
    </form>
  );
}