import { z } from "zod";

export const agronomistSchema = z.object({

  fullName: z.string()
    .trim()
    .min(3, "Enter your full name")
    .regex(
      /^[\p{L}\p{M}\s.'-]+$/u,
      "Enter a valid name"
    ),

  mobile: z.string()
    .regex(/^[6-9]\d{9}$/, "Enter valid mobile number"),

  email: z.string()
    .email("Enter valid email address"),

  gender: z.string()
    .min(1, "Select gender"),

  state: z.string()
    .min(1, "Select state"),

  district: z.string()
    .min(1, "Select district"),

  tehsil: z.string().optional(),

  village: z.string().optional(),

  qualification: z.string()
    .min(1, "Select qualification"),

  specialization: z.string()
    .min(1, "Select specialization"),

  university: z.string()
    .trim()
    .min(2, "Enter university or college name"),

  passingYear: z.string()
    .regex(/^\d{4}$/, "Enter valid passing year")
    .refine(
      (year) =>
        Number(year) >= 1950 &&
        Number(year) <= new Date().getFullYear(),
      "Enter valid passing year"
    ),

  experience: z.string()
    .min(1, "Select work experience"),

  organization: z.string().optional(),

  designation: z.string().optional(),

  preferredLocation: z.string().optional(),

  expertise: z.array(z.string())
    .min(1, "Select at least one area of expertise"),

  additionalInfo: z.string()
    .max(1000, "Maximum 1000 characters")
    .optional(),

  otp: z.string()
    .regex(/^\d{6}$/, "Enter valid 6-digit OTP"),

  terms: z.boolean()
    .refine(
      (value) => value === true,
      "Please accept terms and conditions"
    ),

});