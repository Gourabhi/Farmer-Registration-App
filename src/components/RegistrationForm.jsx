
// function RegistrationForm() {
//   return (
//     <div>
//       <h1></h1>
//     </div>
//   );
// }

// export default RegistrationForm;


import { useState } from "react";

import { useForm } from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";

import { farmerSchema } from "../schemas/farmerSchema";

import { locationData } from "../data/locationData";

import FormField from "./FormField";


// Reusable Tailwind CSS Classes

const sectionStyle = "mb-8";

const headingStyle = `
  text-lg
  font-semibold
  text-[#166534]
  border-b
  border-[#e2e8e4]
  pb-3
  mb-6
`;

const gridStyle = `
  grid
  grid-cols-1
  sm:grid-cols-2
  gap-5
  md:gap-6
`;


// Main Registration Component

function RegistrationForm() {

  const [success, setSuccess] = useState(false);

  const {

    register,
    handleSubmit,
    watch,
    setValue,
    clearErrors,
    reset,

    formState: {
      errors,
      isSubmitting
    }

  } = useForm({

    resolver: zodResolver(farmerSchema),

    mode: "onTouched",

    defaultValues: {

      fullName: "",
      mobile: "",
      email: "",
      dob: "",
      gender: "",
      state: "",
      district: "",
      village: "",
      pincode: "",
      landArea: "",
      ownership: "",
      crop: "",
      irrigation: "",
      experience: "",
      farmingType: "",
      education: "",
      language: "",
      declaration: false

    }

  });


  // Watch State and District

  const selectedState = watch("state");

  const selectedDistrict = watch("district");


  // State List

  const states = Object.keys(locationData);


  // District List

  const districts = selectedState

    ? Object.keys(locationData[selectedState] || {})

    : [];


  // Village List

  const villages =

    locationData[selectedState]?.[selectedDistrict] || [];


  // Maximum Date of Birth

  const today = new Date();

  const maxDate = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0")
  ].join("-");


  // State Change

  const handleStateChange = () => {

    setValue("district", "");

    setValue("village", "");

    clearErrors(["district", "village"]);

  };


  // District Change

  const handleDistrictChange = () => {

    setValue("village", "");

    clearErrors("village");

  };


  // Form Submit

  const onSubmit = (data) => {

    // Connect your backend API here later.
    // data contains the validated farmer information.

    setSuccess(true);

    reset();

  };


  return (

    <main
      className="
        min-h-screen
        bg-[#f0f5ef]
        px-3
        py-5
        sm:px-6
        md:py-10
      "
    >

      {/* Registration Container */}

      <div
        className="
          mx-auto
          w-full
          max-w-[950px]
          overflow-hidden
          rounded-2xl
          bg-white
          shadow-[0_10px_40px_rgba(20,83,45,0.10)]
        "
      >

        {/* =========================
            HEADER SECTION
        ========================= */}

        <header
          className="
            bg-[#14532d]
            px-5
            py-7
            text-white
            sm:px-10
            sm:py-9
          "
        >

          <div
            className="
              mb-4
              text-xl
              font-bold
              tracking-widest
            "
          >
            🌱 GROXIFI
          </div>

          <h1
            className="
              mb-2
              text-2xl
              font-bold
              sm:text-3xl
            "
          >
            Farmer Registration
          </h1>

          <p
            className="
              text-sm
              leading-relaxed
              text-green-100
              sm:text-base
            "
          >
            Empowering farmers. Growing a better tomorrow.
          </p>

        </header>


        {/* =========================
            REGISTRATION FORM
        ========================= */}

        <form
          onSubmit={handleSubmit(
            onSubmit,
            () => setSuccess(false)
          )}
          onChange={() => setSuccess(false)}
          noValidate
          className="p-5 sm:p-8 md:p-10"
        >


          {/* =========================
              01 PERSONAL INFORMATION
          ========================= */}

          <section className={sectionStyle}>

            <h2 className={headingStyle}>
              01 · Personal Information
            </h2>

            <div className={gridStyle}>

              <FormField
                label="Full Name"
                name="fullName"
                placeholder="Enter full name"
                register={register}
                error={errors.fullName}
              />

              <FormField
                label="Mobile Number"
                name="mobile"
                type="tel"
                placeholder="10-digit mobile number"
                maxLength={10}
                inputMode="numeric"
                register={register}
                error={errors.mobile}
              />

              <FormField
                label="Email Address"
                name="email"
                type="email"
                placeholder="example@email.com"
                register={register}
                error={errors.email}
              />

              <FormField
                label="Date of Birth"
                name="dob"
                type="date"
                max={maxDate}
                register={register}
                error={errors.dob}
              />

              <FormField
                label="Gender"
                name="gender"
                options={[
                  "Male",
                  "Female",
                  "Other"
                ]}
                register={register}
                error={errors.gender}
              />

            </div>

          </section>


          {/* =========================
              02 ADDRESS INFORMATION
          ========================= */}

          <section className={sectionStyle}>

            <h2 className={headingStyle}>
              02 · Address Information
            </h2>

            <div className={gridStyle}>

              <FormField
                label="State"
                name="state"
                options={states}
                register={register}
                error={errors.state}
                rules={{
                  onChange: handleStateChange
                }}
              />

              <FormField
                label="District"
                name="district"
                options={districts}
                disabled={!selectedState}
                register={register}
                error={errors.district}
                rules={{
                  onChange: handleDistrictChange
                }}
              />

              <FormField
                label="Village / Town"
                name="village"
                options={villages}
                disabled={!selectedDistrict}
                register={register}
                error={errors.village}
              />

              <FormField
                label="PIN Code"
                name="pincode"
                placeholder="Enter 6-digit PIN code"
                maxLength={6}
                inputMode="numeric"
                register={register}
                error={errors.pincode}
              />

            </div>

          </section>


          {/* =========================
              03 AGRICULTURAL INFORMATION
          ========================= */}

          <section className={sectionStyle}>

            <h2 className={headingStyle}>
              03 · Agricultural Information
            </h2>

            <div className={gridStyle}>

              <FormField
                label="Land Area (Acres)"
                name="landArea"
                type="number"
                placeholder="Enter land area"
                min="0.01"
                step="0.01"
                register={register}
                error={errors.landArea}
                rules={{
                  valueAsNumber: true
                }}
              />

              <FormField
                label="Land Ownership"
                name="ownership"
                options={[
                  "Owned",
                  "Leased",
                  "Both"
                ]}
                register={register}
                error={errors.ownership}
              />

              <FormField
                label="Primary Crop"
                name="crop"
                options={[
                  "Wheat",
                  "Soybean",
                  "Banana",
                  "Cotton",
                  "Vegetables",
                  "Other"
                ]}
                register={register}
                error={errors.crop}
              />

              <FormField
                label="Irrigation Type"
                name="irrigation"
                options={[
                  {
                    value: "Drip",
                    label: "Drip Irrigation"
                  },
                  {
                    value: "Sprinkler",
                    label: "Sprinkler"
                  },
                  {
                    value: "Flood",
                    label: "Flood Irrigation"
                  },
                  {
                    value: "Rainfed",
                    label: "Rainfed"
                  }
                ]}
                register={register}
                error={errors.irrigation}
              />

              <FormField
                label="Farming Experience"
                name="experience"
                options={[
                  {
                    value: "0-5",
                    label: "0 - 5 Years"
                  },
                  {
                    value: "6-10",
                    label: "6 - 10 Years"
                  },
                  {
                    value: "11-20",
                    label: "11 - 20 Years"
                  },
                  {
                    value: "20+",
                    label: "20+ Years"
                  }
                ]}
                register={register}
                error={errors.experience}
              />

              <FormField
                label="Farming Type"
                name="farmingType"
                options={[
                  {
                    value: "Traditional",
                    label: "Traditional Farming"
                  },
                  {
                    value: "Organic",
                    label: "Organic Farming"
                  },
                  {
                    value: "Modern",
                    label: "Modern Farming"
                  },
                  {
                    value: "Mixed",
                    label: "Mixed Farming"
                  }
                ]}
                register={register}
                error={errors.farmingType}
              />

            </div>

          </section>


          {/* =========================
              04 EDUCATIONAL INFORMATION
          ========================= */}

          <section className={sectionStyle}>

            <h2 className={headingStyle}>
              04 · Educational Information
            </h2>

            <div className={gridStyle}>

              <FormField
                label="Qualification"
                name="education"
                options={[
                  {
                    value: "None",
                    label: "No Formal Education"
                  },
                  {
                    value: "Primary",
                    label: "Primary Education"
                  },
                  {
                    value: "10th",
                    label: "10th Pass"
                  },
                  {
                    value: "12th",
                    label: "12th Pass"
                  },
                  "Graduate",
                  "Postgraduate"
                ]}
                register={register}
                error={errors.education}
              />

              <FormField
                label="Preferred Language"
                name="language"
                options={[
                  "Hindi",
                  "English",
                  "Marathi",
                  "Gujarati"
                ]}
                register={register}
                error={errors.language}
              />

            </div>

          </section>


          {/* =========================
              DECLARATION CHECKBOX
          ========================= */}

          <div className="mb-6">

            <div className="flex items-start gap-3">

              <input
                type="checkbox"
                id="declaration"
                {...register("declaration")}
                aria-invalid={Boolean(errors.declaration)}
                aria-describedby={
                  errors.declaration
                    ? "declaration-error"
                    : undefined
                }
                className="
                  mt-0.5
                  h-5
                  w-5
                  shrink-0
                  cursor-pointer
                  accent-green-700
                "
              />

              <label
                htmlFor="declaration"
                className="
                  cursor-pointer
                  text-sm
                  leading-relaxed
                  text-gray-600
                "
              >
                I confirm that the information
                provided is correct.
              </label>

            </div>

            {errors.declaration && (

              <p
                id="declaration-error"
                className="mt-2 text-xs text-red-600"
              >
                {errors.declaration.message}
              </p>

            )}

          </div>


          {/* =========================
              SUBMIT BUTTON
          ========================= */}

          <button
            type="submit"
            disabled={isSubmitting}
            className="
              w-full
              cursor-pointer
              rounded-lg
              bg-[#15803d]
              px-5
              py-4
              font-semibold
              text-white
              transition-all
              duration-300
              hover:-translate-y-0.5
              hover:bg-[#166534]
              hover:shadow-lg
              active:translate-y-0
              focus-visible:ring-4
              focus-visible:ring-green-200
              disabled:cursor-not-allowed
              disabled:opacity-50
            "
          >

            {isSubmitting
              ? "Submitting..."
              : "Register Farmer →"
            }

          </button>


          {/* =========================
              SUCCESS MESSAGE
          ========================= */}

          {success && (

            <div
              role="status"
              className="
                mt-5
                rounded-lg
                border
                border-green-200
                bg-green-50
                p-4
                text-center
                text-sm
                font-medium
                text-green-700
              "
            >
              Form validated successfully!
              Demo data is not saved.
            </div>

          )}


          {/* =========================
              FOOTER
          ========================= */}

          <p
            className="
              mt-6
              text-center
              text-xs
              text-gray-500
            "
          >
            © Groxifi | Empowering Indian Farmers
          </p>

        </form>

      </div>

    </main>

  );

}

export default RegistrationForm;
