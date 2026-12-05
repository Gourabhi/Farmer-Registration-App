
import { z } from "zod";
import { locationData } from "../data/locationData";

export const farmerSchema = z.object({

  // Personal Information

  fullName: z
    .string()
    .trim()
    .min(3, "Name must contain at least 3 characters")
    .max(100, "Name is too long"),

  mobile: z
    .string()
    .regex(
      /^[6-9][0-9]{9}$/,
      "Enter a valid 10-digit mobile number"
    ),

  email: z
    .string()
    .trim()
    .email("Enter a valid email address"),

  dob: z
    .string()
    .refine((value) => {
      const date = new Date(value + "T00:00:00");

      return (
        value !== "" &&
        !Number.isNaN(date.getTime()) &&
        date <= new Date()
      );
    }, "Enter a valid date of birth"),

  gender: z
    .enum(["Male", "Female", "Other"], {
      message: "Select gender"
    }),


  // Address Information

  state: z
    .string()
    .min(1, "Select state"),

  district: z
    .string()
    .min(1, "Select district"),

  village: z
    .string()
    .min(1, "Select village"),

  pincode: z
    .string()
    .regex(
      /^[1-9][0-9]{5}$/,
      "Enter a valid 6-digit PIN code"
    ),


  // Agricultural Information

  landArea: z
    .number({
      message: "Enter valid land area"
    })
    .min(0.01, "Land area must be at least 0.01 acres"),

  ownership: z.enum(
    ["Owned", "Leased", "Both"],
    { message: "Select land ownership" }
  ),

  crop: z.enum(
    ["Wheat", "Soybean", "Banana",
     "Cotton", "Vegetables", "Other"],
    { message: "Select primary crop" }
  ),

  irrigation: z.enum(
    ["Drip", "Sprinkler", "Flood", "Rainfed"],
    { message: "Select irrigation type" }
  ),

  experience: z.enum(
    ["0-5", "6-10", "11-20", "20+"],
    { message: "Select farming experience" }
  ),

  farmingType: z.enum(
    ["Traditional", "Organic", "Modern", "Mixed"],
    { message: "Select farming type" }
  ),


  // Educational Information

  education: z.enum(
    ["None", "Primary", "10th", "12th",
     "Graduate", "Postgraduate"],
    { message: "Select qualification" }
  ),

  language: z.enum(
    ["Hindi", "English", "Marathi", "Gujarati"],
    { message: "Select preferred language" }
  ),


  // Declaration

  declaration: z
    .boolean()
    .refine(
      (value) => value === true,
      "Please accept the declaration"
    )

}).superRefine((data, ctx) => {

  const districts = locationData[data.state];

  if (!districts) {
    ctx.addIssue({
      code: "custom",
      path: ["state"],
      message: "Select a valid state"
    });

    return;
  }

  const villages = districts[data.district];

  if (!villages) {
    ctx.addIssue({
      code: "custom",
      path: ["district"],
      message: "Select a valid district"
    });

    return;
  }

  if (!villages.includes(data.village)) {
    ctx.addIssue({
      code: "custom",
      path: ["village"],
      message: "Select a valid village"
    });
  }

});
