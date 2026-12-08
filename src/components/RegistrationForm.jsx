import { useState, useEffect } from "react";

import { useForm } from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";

import { farmerSchema } from "../schemas/farmerSchema";
import CropMultiSelect from "./CropMultiSelect";
import { Controller } from "react-hook-form";
import { cropData } from "../data/cropData";

import FormField from "./FormField";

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
  const [stateList, setStateList] = useState([]);
  const [locationData, setLocationData] = useState({});
  const [loading, setLoading] = useState(false);
  const [locationError, setLocationError] = useState("");

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    control,
    clearErrors,
    reset,

    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(farmerSchema),

    mode: "onTouched",

    defaultValues: {
      fullName: "",
      mobile: "",
      email: "",
      gender: "",
      state: "",
      district: "",
      tehsil: "",
      village: "",
      landArea: "",
      crop: "",
      cropCategory: "",
      crop: [],
      irrigation: "",
      farmingType: "",
      declaration: false,
      animalHusbandry: "",
      cropSellingLocation: "",
    },
  });

  const selectedCropCategory = watch("cropCategory");

  const cropOptions = cropData[selectedCropCategory] || [];

  // Watch selected location
  const selectedState = watch("state");
  const selectedDistrict = watch("district");
  const selectedTehsil = watch("tehsil");

  const selectedCategory = watch("cropCategory");
  useEffect(() => {
    fetch("/locations/states.json")
      .then((res) => {
        if (!res.ok) throw new Error("States JSON not found");
        return res.json();
      })
      .then(setStateList)
      .catch((error) => setLocationError(error.message));
  }, []);

  useEffect(() => {
    setLocationData({});
    const state = stateList.find((item) => item.name === selectedState);
    if (!state) {
      setLoading(false);
      return;
    }
    const controller = new AbortController();
    setLoading(true);
    setLocationError("");
    fetch(`/locations/${state.file}`, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error("State data not found");
        return res.json();
      })
      .then(setLocationData)
      .catch((error) => {
        if (error.name !== "AbortError") setLocationError(error.message);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [selectedState, stateList]);

  const states = stateList.map((item) => item.name).sort();
  const districts = Object.keys(locationData).sort();
  const districtData = locationData[selectedDistrict];
  const tehsils =
    districtData && !Array.isArray(districtData)
      ? Object.keys(districtData).sort()
      : [];
  const villageData = districtData?.[selectedTehsil];
  const villages = Array.isArray(villageData)
    ? [...new Set(villageData)].sort()
    : [];

  // State Change

  const handleStateChange = () => {
    setValue("district", "");
    setValue("tehsil", "");
    setValue("village", "");

    clearErrors(["district", "tehsil", "village"]);
  };

  // District Change

  const handleDistrictChange = () => {
    setValue("tehsil", "");
    setValue("village", "");

    clearErrors(["tehsil", "village"]);
  };

  // Tehsil Change

  const handleTehsilChange = () => {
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
          onSubmit={handleSubmit(onSubmit, () => setSuccess(false))}
          onChange={() => setSuccess(false)}
          noValidate
          className="p-5 sm:p-8 md:p-10"
        >
          {/* =========================
              01 PERSONAL INFORMATION
          ========================= */}

          <section className={sectionStyle}>
            <h2 className={headingStyle}>01 · Personal Information</h2>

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
                label="Gender"
                name="gender"
                options={["Male", "Female", "Other"]}
                register={register}
                error={errors.gender}
              />
            </div>
          </section>

          {/* =========================
              02 ADDRESS INFORMATION
          ========================= */}

          <section className={sectionStyle}>
            <h2 className={headingStyle}>02 · Address Information</h2>
            {locationError && (
              <p className="mb-4 text-sm text-red-600">{locationError}</p>
            )}

            <div className={gridStyle}>
              {/* State Dropdown */}

              <FormField
                label="State"
                name="state"
                options={states}
                register={register}
                error={errors.state}
                rules={{
                  onChange: handleStateChange,
                }}
              />

              {/* District Dropdown */}

              <FormField
                label="District"
                name="district"
                options={districts}
                disabled={!selectedState || loading}
                register={register}
                error={errors.district}
                rules={{
                  onChange: handleDistrictChange,
                }}
              />

              {/* Tehsil Dropdown - NEW */}

              <FormField
                label="Sub-District / Tehsil"
                name="tehsil"
                options={tehsils}
                disabled={!selectedDistrict || loading}
                register={register}
                error={errors.tehsil}
                rules={{
                  onChange: handleTehsilChange,
                }}
              />

              {/* Village Dropdown */}

              <FormField
                label="Village"
                name="village"
                options={villages}
                disabled={!selectedTehsil || loading}
                register={register}
                error={errors.village}
              />
            </div>
          </section>

          {/* =========================
              03 AGRICULTURAL INFORMATION
          ========================= */}

          <section className={sectionStyle}>
            <h2 className={headingStyle}>03 · Agricultural Information</h2>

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
                  valueAsNumber: true,
                }}
              />

              <FormField
                label="Crop Category"
                name="cropCategory"
                options={Object.keys(cropData)}
                register={register}
                error={errors.cropCategory}
                rules={{
                  onChange: () => {
                    setValue("crop", [], {
                      shouldValidate: true,
                      shouldDirty: true,
                    });
                  },
                }}
              />

              <div className="md:col-span-2">
                <Controller
                  name="crop"
                  control={control}
                  render={({ field, fieldState }) => (
                    <CropMultiSelect
                      key={selectedCropCategory}
                      options={cropOptions}
                      value={field.value || []}
                      onChange={(selectedCrops) => {
                        setValue("crop", selectedCrops, {
                          shouldValidate: true,
                          shouldDirty: true,
                          shouldTouch: true,
                        });
                      }}
                      disabled={!selectedCropCategory}
                      error={fieldState.error?.message}
                    />
                  )}
                />
              </div>

              <div className="col-span-full grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
                {/* Irrigation Type */}
                <div>
                  <label className="block text-sm font-semibold text-gray-800 mb-2">
                    Irrigation Type <span className="text-red-500">*</span>
                  </label>

                  <select
                    {...register("irrigationType")}
                    className="w-full h-12 px-5 text-sm font-normal
                    text-gray-800 bg-gray-50 border border-gray-300
                    rounded-lg outline-none focus:ring-1
                    focus:ring-green-500 focus:border-green-500"
                  >
                    <option value="">Select Irrigation Type</option>
                    <option value="Drip Irrigation">Drip Irrigation</option>
                    <option value="Sprinkler Irrigation">
                      Sprinkler Irrigation
                    </option>
                    <option value="Flood Irrigation">Flood Irrigation</option>
                    <option value="Canal Irrigation">Canal Irrigation</option>
                    <option value="Tube Well">Tube Well</option>
                    <option value="Rainfed">Rainfed</option>
                    <option value="Other">Other</option>
                  </select>

                  {errors.irrigationType && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.irrigationType.message}
                    </p>
                  )}
                </div>

                {/* Farming Type */}
                <div>
                  <label className="block text-sm font-semibold text-gray-800 mb-2">
                    Farming Type <span className="text-red-500">*</span>
                  </label>

                  <select
                    {...register("farmingType")}
                    className="w-full h-12 px-5 text-sm font-normal
                    text-gray-800 bg-gray-50 border border-gray-300
                    rounded-lg outline-none focus:ring-1
                    focus:ring-green-500 focus:border-green-500"
                  >
                    <option value="">Select Farming Type</option>
                    <option value="Organic Farming">Organic Farming</option>
                    <option value="Natural Farming">Natural Farming</option>
                    <option value="Conventional Farming">
                      Conventional Farming
                    </option>
                    <option value="Mixed Farming">Mixed Farming</option>
                    <option value="Commercial Farming">
                      Commercial Farming
                    </option>
                    <option value="Integrated Farming">
                      Integrated Farming
                    </option>
                    <option value="Other">Other</option>
                  </select>

                  {errors.farmingType && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.farmingType.message}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </section>

          <div className="col-span-full grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
            {/* Animal Husbandry */}
            <div className="w-full">
              <label className="block text-sm font-semibold text-gray-800 mb-3">
                Do you also practice animal husbandry?
                <span className="text-red-500"> *</span>
              </label>

              <div className="flex items-center gap-8">
                <label className="flex items-center gap-2 text-sm text-gray-800 cursor-pointer">
                  <input
                    type="radio"
                    value="Yes"
                    {...register("animalHusbandry")}
                    className="w-4 h-4 accent-green-600"
                  />
                  Yes
                </label>

                <label className="flex items-center gap-2 text-sm text-gray-800 cursor-pointer">
                  <input
                    type="radio"
                    value="No"
                    {...register("animalHusbandry")}
                    className="w-4 h-4 accent-green-600"
                  />
                  No
                </label>
              </div>

              {errors.animalHusbandry && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.animalHusbandry.message}
                </p>
              )}
            </div>

            {/* Crop Selling Location */}
            <div className="w-full">
              <label
                htmlFor="cropSellingLocation"
                className="block text-sm font-semibold text-gray-800 mb-2"
              >
                Where do you sell your crops?
                <span className="text-red-500"> *</span>
              </label>

              <input
                id="cropSellingLocation"
                type="text"
                placeholder="Enter crop selling location"
                {...register("cropSellingLocation")}
                className="w-full h-12 px-5 text-sm font-normal
      text-gray-800 bg-gray-50 border border-gray-300
      rounded-lg outline-none focus:border-green-500"
              />

              {errors.cropSellingLocation && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.cropSellingLocation.message}
                </p>
              )}
            </div>
          </div>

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
                  errors.declaration ? "declaration-error" : undefined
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
                I confirm that the information provided is correct.
              </label>
            </div>

            {errors.declaration && (
              <p id="declaration-error" className="mt-2 text-xs text-red-600">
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
            {isSubmitting ? "Submitting..." : "Send OTP →"}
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
              Form validated successfully! Demo data is not saved.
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
