// import { z } from "zod";

// //import { locationData } from "../data/locationData";

// export const registrationSchema = z.object({

//   state: z.string()
//     .min(1, "Please select State"),

//   district: z.string()
//     .min(1, "Please select District"),

//   tehsil: z.string()
//     .min(1, "Please select Tehsil"),

//   village: z.string()
//     .min(1, "Please select Village")

// }).superRefine((data, ctx) => {

//   const state = locationData[data.state];

//   if (!state) {

//     ctx.addIssue({
//       code: "custom",
//       path: ["state"],
//       message: "Invalid State"
//     });

//     return;
//   }

//   const district = state[data.district];

//   if (!district) {

//     ctx.addIssue({
//       code: "custom",
//       path: ["district"],
//       message: "Invalid District"
//     });

//     return;
//   }

//   const tehsil = district[data.tehsil];

//   if (!tehsil) {

//     ctx.addIssue({
//       code: "custom",
//       path: ["tehsil"],
//       message: "Invalid Tehsil"
//     });

//     return;
//   }

//   if (!tehsil.includes(data.village)) {

//     ctx.addIssue({
//       code: "custom",
//       path: ["village"],
//       message: "Invalid Village"
//     });

//   }

// });