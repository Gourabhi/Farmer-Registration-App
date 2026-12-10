import { useEffect, useState } from "react";

import {
  UserRound,
  MapPin,
  BriefcaseBusiness,
  Sprout,
  ChevronDown,
  Check,
  ArrowLeft,
  Send,
} from "lucide-react";

import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import agricultureBg from "../assets/FrontendImage.jpg";
import NewGroxifiLogo from "../assets/NewGroxifiLogo.png";

const locationFiles = import.meta.glob(
  "../../scripts/public/locations/state_*.json",
  {
    eager: true,
    import: "default",
  }
);


const employmentOptions = [
  "Employed",
  "Self Employed",
  "Freelancer",
  "Government Employee",
  "Research Scholar",
  "Student",
  "Fresher",
  "Unemployed",
  "Other",
];

const experienceOptions = [
  "No Experience",
  "Less than 1 Year",
  "1–3 Years",
  "3–5 Years",
  "5–10 Years",
  "10–15 Years",
  "Above 15 Years",
];

const expertiseOptions = [
  "Agronomy",
  "Soil Science",
  "Crop Production",
  "Soil Fertility Management",
  "Plant Nutrition",
  "Horticulture",
  "Pest Management",
  "Plant Disease Management",
  "Weed Management",
  "Organic Farming",
  "Natural Farming",
  "Irrigation Management",
  "Precision Farming",
  "Seed Technology",
  "Agricultural Extension",
  "Protected Cultivation",
  "Post Harvest Management",
  "Agricultural Research",
  "Agroforestry",
  "Other",
];

const cropOptions = [
  "Wheat (गेहूँ)",
  "Rice (धान)",
  "Soybean (सोयाबीन)",
  "Maize (मक्का)",
  "Cotton (कपास)",
  "Sugarcane (गन्ना)",
  "Banana (केला)",
  "Potato (आलू)",
  "Onion (प्याज)",
  "Garlic (लहसुन)",
  "Tomato (टमाटर)",
  "Chilli (मिर्च)",
  "Gram (चना)",
  "Mustard (सरसों)",
  "Groundnut (मूंगफली)",
  "Pulses (दलहन)",
  "Oilseeds (तिलहन)",
  "Fruits (फल)",
  "Vegetables (सब्जियाँ)",
  "Spices (मसाले)",
  "Medicinal Plants",
  "Other",
];


const agronomistSchema = z
  .object({
    fullName: z
      .string()
      .trim()
      .min(3, "Please enter your full name")
      .regex(/^[\p{L}\p{M}\s.'-]+$/u, "Please enter a valid name"),

    gender: z.enum(["Male", "Female", "Other"], {
      message: "Please select gender",
    }),

    mobileNumber: z
      .string()
      .regex(/^[6-9]\d{9}$/, "Enter a valid 10 digit mobile number"),

    email: z.string().trim().email("Please enter a valid email address"),

    state: z.string().min(1, "Please select state"),

    district: z.string().min(1, "Please select district"),

    tehsil: z.string().min(1, "Please select tehsil"),

    village: z.string().min(1, "Please select village or city"),

    address: z.string().trim().min(5, "Please enter complete address"),

    pinCode: z.string().regex(/^[1-9]\d{5}$/, "Enter a valid 6 digit PIN code"),

    employmentStatus: z.string().min(1, "Please select employment status"),

    organizationName: z.string().trim(),

    designation: z.string().trim(),

    totalExperience: z.string().min(1, "Please select total work experience"),

    fieldExperience: z.string().min(1, "Please select field experience"),

    farmersAssisted: z
      .string()
      .regex(/^\d+$/, "Enter a valid number of farmers"),

    workingLocation: z.string().trim().min(2, "Please enter working location"),

    expertise: z
      .array(z.string())
      .min(1, "Please select at least one expertise"),

    cropSpecialization: z
      .array(z.string())
      .min(1, "Please select at least one crop"),
  })
  .superRefine((data, ctx) => {
    const employed = ["Employed", "Government Employee"].includes(
      data.employmentStatus,
    );

    if (employed && !data.organizationName) {
      ctx.addIssue({
        code: "custom",
        path: ["organizationName"],
        message: "Please enter organization name",
      });
    }

    if (employed && !data.designation) {
      ctx.addIssue({
        code: "custom",
        path: ["designation"],
        message: "Please enter designation",
      });
    }
  });


const inputClass = `
  w-full
  rounded-xl
  border
  border-gray-300
  bg-white
  px-4
  py-3
  text-sm
  text-gray-800
  outline-none
  transition
  placeholder:text-gray-400
  focus:border-green-600
  focus:ring-2
  focus:ring-green-100
  disabled:bg-gray-100
  disabled:cursor-not-allowed
`;


function FormField({ label, required = false, error, children }) {
  return (
    <div className="min-w-0 space-y-2">
      <label className="block text-sm font-semibold text-gray-700">
        {label}

        {required && <span className="ml-1 text-red-500">*</span>}
      </label>

      {children}

      {error && (
        <p className="text-xs font-medium text-red-500">{error.message}</p>
      )}
    </div>
  );
}


function FormSection({ title, icon: Icon, children }) {
  return (
    <section className="rounded-2xl border border-green-100 bg-white p-5 shadow-sm md:p-7">
      <div className="mb-6 flex items-center gap-3 border-b border-green-100 pb-4">
        <div className="rounded-xl bg-green-100 p-3 text-green-700">
          <Icon size={23} />
        </div>

        <h2 className="text-lg font-bold text-green-800 md:text-xl">{title}</h2>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">{children}</div>
    </section>
  );
}


function MultiSelectDropdown({ options, value = [], onChange, placeholder }) {
  const [isOpen, setIsOpen] = useState(false);

  const toggleOption = (option) => {
    if (value.includes(option)) {
      onChange(value.filter((item) => item !== option));
    } else {
      onChange([...value, option]);
    }
  };

  return (
    <div className="relative">
      <button
        type="button"
        aria-expanded={isOpen}
        onClick={() => setIsOpen(!isOpen)}
        className={`${inputClass} flex items-center justify-between gap-3 text-left`}
      >
        <span className="min-w-0 flex-1 break-words">
          {value.length > 0 ? (
            <span className="text-gray-800">{value.join(", ")}</span>
          ) : (
            <span className="text-gray-400">{placeholder}</span>
          )}
        </span>

        <ChevronDown
          size={18}
          className={`shrink-0 text-gray-500 transition-transform ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {isOpen && (
        <div className="mt-2 overflow-hidden rounded-xl border border-green-200 bg-white shadow-lg">
          <div className="max-h-60 overflow-y-auto p-2">
            {options.map((option) => (
              <label
                key={option}
                className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 hover:bg-green-50"
              >
                <input
                  type="checkbox"
                  checked={value.includes(option)}
                  onChange={() => toggleOption(option)}
                  className="h-4 w-4 shrink-0 accent-green-700"
                />

                <span className="text-sm text-gray-700">{option}</span>
              </label>
            ))}
          </div>

          <div className="border-t bg-gray-50 p-3">
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-green-700 py-2.5 text-sm font-semibold text-white hover:bg-green-800"
            >
              <Check size={16} />
              Done ({value.length} Selected)
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function AgronomistForm({ onBack }) {
  const [locationData, setLocationData] = useState({});
  const [locationError, setLocationError] = useState("");
  const [loadingLocations, setLoadingLocations] = useState(true);

  const [submitMessage, setSubmitMessage] = useState("");

  const {
    register,
    handleSubmit,
    control,
    watch,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(agronomistSchema),

    mode: "onBlur",

    defaultValues: {
      fullName: "",
      gender: "",
      mobileNumber: "",
      email: "",
      state: "",
      district: "",
      tehsil: "",
      village: "",
      address: "",
      pinCode: "",
      employmentStatus: "",
      organizationName: "",
      designation: "",
      totalExperience: "",
      fieldExperience: "",
      farmersAssisted: "",
      workingLocation: "",
      expertise: [],
      cropSpecialization: [],
    },
  });

 useEffect(() => {
  try {
    setLoadingLocations(true);
    setLocationError("");

    const files = Object.values(locationFiles);

    if (files.length === 0) {
      throw new Error("No location JSON files found");
    }

    console.log("Total Location Files:", files.length);
    console.log("First State Data:", files[0]);

    const combinedData = Object.assign({}, ...files);

    setLocationData(combinedData);

    console.log("Combined Location Data:", combinedData);

  } catch (error) {
    console.error("Location Error:", error);
    setLocationError(error.message);

  } finally {
    setLoadingLocations(false);
  }
}, []);


  const selectedState = watch("state");
  const selectedDistrict = watch("district");
  const selectedTehsil = watch("tehsil");
  const employmentStatus = watch("employmentStatus");

  const organizationRequired = ["Employed", "Government Employee"].includes(
    employmentStatus,
  );

  const states = Object.keys(locationData).sort();

  const districts = Object.keys(locationData[selectedState] || {}).sort();

  const tehsils = Object.keys(
    locationData[selectedState]?.[selectedDistrict] || {},
  ).sort();

  const villages =
    locationData[selectedState]?.[selectedDistrict]?.[selectedTehsil] || [];


  const onSubmit = (data) => {
    const formData = {
      ...data,
      farmersAssisted: Number(data.farmersAssisted),
      profileType: "agronomist",
    };

    console.log("Agronomist Registration:", formData);

    setSubmitMessage(
      "Form validation successful. Backend submission is not connected yet.",
    );
  };


  return (
    <div
      className="relative min-h-screen bg-cover bg-center bg-fixed px-4 py-8 md:py-12"
      style={{
        backgroundImage: `url(${agricultureBg})`,
      }}
    >

      <div className="absolute inset-0 bg-green-950/60" />

      <div className="relative mx-auto w-full max-w-6xl">
        <div className="overflow-hidden rounded-3xl bg-white/95 shadow-2xl backdrop-blur-sm">
          {/* HEADER */}

          <header className="relative bg-gradient-to-r from-green-950 via-green-800 to-green-700 px-4 py-5 text-center text-white">
            {onBack && (
              <button
                type="button"
                onClick={onBack}
                className="absolute left-4 top-4 flex items-center gap-2 rounded-lg bg-white/10 px-3 py-2 text-sm hover:bg-white/20"
              >
                <ArrowLeft size={17} />
                Back
              </button>
            )}

            <div className="mx-auto mb-4 flex w-fit items-center justify-center rounded-2xl bg-white p-3 shadow-lg">
              <img
                src={NewGroxifiLogo}
                alt="Groxifi Logo"
                className="h-12 w-auto object-contain md:h-16"
              />
            </div>

            <h1 className="text-2xl font-bold md:text-4xl">
              Agronomist Registration
            </h1>

            <p className="mt-3 text-sm text-green-100 md:text-base">
              Join our network of agricultural experts
            </p>
          </header>


          <form
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="space-y-6 p-4 md:p-8"
          >

            <FormSection title="Personal Information" icon={UserRound}>
              <FormField label="Full Name" required error={errors.fullName}>
                <input
                  type="text"
                  placeholder="Enter your full name"
                  className={inputClass}
                  {...register("fullName")}
                />
              </FormField>

              <FormField label="Gender" required error={errors.gender}>
                <div className="flex min-h-12 flex-wrap items-center gap-5">
                  {["Male", "Female", "Other"].map((gender) => (
                    <label
                      key={gender}
                      className="flex cursor-pointer items-center gap-2 text-sm text-gray-700"
                    >
                      <input
                        type="radio"
                        value={gender}
                        {...register("gender")}
                        className="h-4 w-4 accent-green-700"
                      />

                      {gender}
                    </label>
                  ))}
                </div>
              </FormField>

              <FormField
                label="Mobile Number"
                required
                error={errors.mobileNumber}
              >
                <div className="flex">
                  <span className="flex items-center rounded-l-xl border border-r-0 border-gray-300 bg-gray-100 px-4 text-sm font-semibold text-gray-600">
                    +91
                  </span>

                  <input
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    placeholder="Enter mobile number"
                    className={`${inputClass} rounded-l-none`}
                    {...register("mobileNumber")}
                  />
                </div>
              </FormField>

              <FormField label="Email Address" required error={errors.email}>
                <input
                  type="email"
                  placeholder="Enter email address"
                  className={inputClass}
                  {...register("email")}
                />
              </FormField>
            </FormSection>

            <FormSection title="Address Information" icon={MapPin}>
              {locationError && (
                <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600 md:col-span-2">
                  {locationError}
                </p>
              )}

              <FormField label="State" required error={errors.state}>
                <select
                  className={inputClass}
                  disabled={loadingLocations}
                  {...register("state", {
                    onChange: () => {
                      setValue("district", "");
                      setValue("tehsil", "");
                      setValue("village", "");
                    },
                  })}
                >
                  <option value="">
                    {loadingLocations ? "Loading states..." : "Select State"}
                  </option>

                  {states.map((state) => (
                    <option key={state} value={state}>
                      {state}
                    </option>
                  ))}
                </select>
              </FormField>

              <FormField label="District" required error={errors.district}>
                <select
                  className={inputClass}
                  disabled={!selectedState}
                  {...register("district", {
                    onChange: () => {
                      setValue("tehsil", "");
                      setValue("village", "");
                    },
                  })}
                >
                  <option value="">Select District</option>

                  {districts.map((district) => (
                    <option key={district} value={district}>
                      {district}
                    </option>
                  ))}
                </select>
              </FormField>


              <FormField
                label="Tehsil / Sub District"
                required
                error={errors.tehsil}
              >
                <select
                  className={inputClass}
                  disabled={!selectedDistrict}
                  {...register("tehsil", {
                    onChange: () => {
                      setValue("village", "");
                    },
                  })}
                >
                  <option value="">Select Tehsil</option>

                  {tehsils.map((tehsil) => (
                    <option key={tehsil} value={tehsil}>
                      {tehsil}
                    </option>
                  ))}
                </select>
              </FormField>


              <FormField label="Village / City" required error={errors.village}>
                <select
                  className={inputClass}
                  disabled={!selectedTehsil}
                  {...register("village")}
                >
                  <option value="">Select Village / City</option>

                  {villages.map((village) => (
                    <option key={village} value={village}>
                      {village}
                    </option>
                  ))}
                </select>
              </FormField>

              <div className="md:col-span-2">
                <FormField
                  label="Complete Address"
                  required
                  error={errors.address}
                >
                  <textarea
                    rows={3}
                    placeholder="Enter your complete address"
                    className={`${inputClass} resize-y`}
                    {...register("address")}
                  />
                </FormField>
              </div>


              <FormField label="PIN Code" required error={errors.pinCode}>
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  placeholder="Enter 6 digit PIN code"
                  className={inputClass}
                  {...register("pinCode")}
                />
              </FormField>
            </FormSection>


            <FormSection
              title="Professional Information"
              icon={BriefcaseBusiness}
            >
              <div className="md:col-span-2">
                <FormField
                  label="Current Employment Status"
                  required
                  error={errors.employmentStatus}
                >
                  <select
                    className={inputClass}
                    {...register("employmentStatus")}
                  >
                    <option value="">Select Employment Status</option>

                    {employmentOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </FormField>
              </div>

              <FormField
                label="Organization / Company Name"
                required={organizationRequired}
                error={errors.organizationName}
              >
                <input
                  type="text"
                  placeholder="Enter organization name"
                  className={inputClass}
                  {...register("organizationName")}
                />
              </FormField>

              <FormField
                label="Current Designation"
                required={organizationRequired}
                error={errors.designation}
              >
                <input
                  type="text"
                  placeholder="Enter current designation"
                  className={inputClass}
                  {...register("designation")}
                />
              </FormField>

              <FormField
                label="Total Work Experience"
                required
                error={errors.totalExperience}
              >
                <select className={inputClass} {...register("totalExperience")}>
                  <option value="">Select Experience</option>

                  {experienceOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </FormField>

              <FormField
                label="Field Experience"
                required
                error={errors.fieldExperience}
              >
                <select className={inputClass} {...register("fieldExperience")}>
                  <option value="">Select Field Experience</option>

                  {experienceOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </FormField>

              <FormField
                label="Number of Farmers Assisted"
                required
                error={errors.farmersAssisted}
              >
                <input
                  type="number"
                  min={0}
                  step={1}
                  placeholder="Enter number of farmers"
                  className={inputClass}
                  {...register("farmersAssisted")}
                />
              </FormField>

              <FormField
                label="Current Working Location"
                required
                error={errors.workingLocation}
              >
                <input
                  type="text"
                  placeholder="Enter current working location"
                  className={inputClass}
                  {...register("workingLocation")}
                />
              </FormField>
            </FormSection>

            <FormSection title="Agricultural Expertise" icon={Sprout}>
              <div className="md:col-span-2">
                <FormField
                  label="Area of Expertise"
                  required
                  error={errors.expertise}
                >
                  <Controller
                    name="expertise"
                    control={control}
                    render={({ field }) => (
                      <MultiSelectDropdown
                        options={expertiseOptions}
                        value={field.value}
                        onChange={field.onChange}
                        placeholder="Select Area of Expertise"
                      />
                    )}
                  />
                </FormField>
              </div>

              <div className="md:col-span-2">
                <FormField
                  label="Crop Specialization"
                  required
                  error={errors.cropSpecialization}
                >
                  <Controller
                    name="cropSpecialization"
                    control={control}
                    render={({ field }) => (
                      <MultiSelectDropdown
                        options={cropOptions}
                        value={field.value}
                        onChange={field.onChange}
                        placeholder="Select Crop Specialization"
                      />
                    )}
                  />
                </FormField>
              </div>
            </FormSection>


            <button
              type="submit"
              className="flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-green-800 to-green-600 py-4 text-base font-bold text-white shadow-lg transition hover:from-green-900 hover:to-green-700"
            >
              <Send size={20} />
              Submit Registration
            </button>

            {submitMessage && (
              <div
                role="status"
                className="rounded-xl border border-green-200 bg-green-50 p-4 text-center text-sm text-green-800"
              >
                {submitMessage}
              </div>
            )}
          </form>

          <footer className="border-t border-green-100 bg-green-50 px-4 py-5 text-center">
            <p className="text-sm font-semibold text-green-800">
              Groxifi | Agricultural Expert Network
            </p>

            <p className="mt-1 text-xs text-gray-500">
              © {new Date().getFullYear()} Groxifi. All rights reserved.
            </p>
          </footer>
        </div>
      </div>
    </div>
  );
}
