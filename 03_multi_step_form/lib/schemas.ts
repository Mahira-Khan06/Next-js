import { z } from "zod";

export const accountSchema = z
  .object({
    name: z.string().min(2, "Enter your full name"),
    email: z.string().email("Enter a valid email address"),
    password: z
      .string()
      .min(8, "Use at least 8 characters")
      .regex(/\d/, "Include at least one number"),
    confirmPassword: z.string(),
  })
  .refine((d) => d.password === d.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export const detailsSchema = z.object({
  username: z
    .string()
    .min(3, "Use at least 3 characters")
    .regex(/^[a-zA-Z0-9_]+$/, "Letters, numbers and underscores only"),
  role: z.string().min(1, "Choose a role"),
  country: z.string().min(1, "Choose a country"),
});

export const planSchema = z.object({
  plan: z.string().min(1, "Pick a plan"),
  terms: z.boolean().refine((v) => v === true, {
    message: "Please accept the terms to continue",
  }),
});

export const signupSchema = z.object({
  account: accountSchema,
  details: detailsSchema,
  plan: planSchema,
});

export type AccountValues = z.infer<typeof accountSchema>;
export type DetailsValues = z.infer<typeof detailsSchema>;
export type PlanValues = z.infer<typeof planSchema>;
export type SignupData = z.infer<typeof signupSchema>;