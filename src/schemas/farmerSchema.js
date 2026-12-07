import { z } from "zod";

import { cropData } from "../data/cropData";

export const farmerSchema = z
  .object({
    // Personal Information

    fullName: z
      .string()
      .trim()
      .min(3, "Name must contain at least 3 characters")
      .max(100, "Name is too long"),

    mobile: z
      .string()
      .regex(/^[6-9][0-9]{9}$/, "Enter a valid 10-digit mobile number"),

    email: z.string().trim().email("Enter a valid email address"),

    gender: z.enum(["Male", "Female", "Other"], {
      message: "Select gender",
    }),

    // Address Information

    state: z.string().min(1, "Select state"),

    district: z.string().min(1, "Select district"),

    tehsil: z.string().min(1, "Select tehsil"),

    village: z.string().min(1, "Select village"),

    landArea: z
      .number({
        message: "Enter valid land area",
      })
      .min(0.01, "Land area must be at least 0.01 acres"),

    ownership: z.enum(["Owned", "Leased", "Both"], {
      message: "Select land ownership",
    }),

    crop: z.array(z.string()).min(1, "Please select at least one crop"),

    cropCategory: z.string().min(1, "Please select crop category"),

    crop: z.array(z.string()).min(1, "Please select at least one crop"),

    // irrigation: z.enum(["Drip", "Sprinkler", "Flood", "Rainfed"], {
    //   message: "Select irrigation type",
    // }),

    irrigationType: z.string().min(1, "Please select irrigation type"),

    experience: z.enum(["0-5", "6-10", "11-20", "20+"], {
      message: "Select farming experience",
    }),


    farmingType: z.enum(["Traditional", "Organic", "Modern", "Mixed"], {
      message: "Select farming type",
    }),

    // Declaration

    declaration: z
      .boolean()
      .refine((value) => value === true, "Please accept the declaration"),
  })
  .superRefine((data, ctx) => {
    const districts = locationData[data.state];

    if (!districts) {
      ctx.addIssue({
        code: "custom",
        path: ["state"],
        message: "Select a valid state",
      });

      return;
    }

    const villages = districts[data.district];

    if (!villages) {
      ctx.addIssue({
        code: "custom",
        path: ["district"],
        message: "Select a valid district",
      });

      return;
    }

    if (!villages.includes(data.village)) {
      ctx.addIssue({
        code: "custom",
        path: ["village"],
        message: "Select a valid village",
      });
    }

    if (!data.crop.every((crop) => allowedCrops.includes(crop))) {
      ctx.addIssue({
        code: "custom",
        path: ["crop"],
        message: "Please select valid crops",
      });
    }
  });
