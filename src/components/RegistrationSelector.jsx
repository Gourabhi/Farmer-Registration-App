import { useState } from "react";

import {
  Tractor,
  GraduationCap,
  Sprout,
  Check,
  ArrowRight,
} from "lucide-react";

import agricultureBg from "../assets/FrontendImage.jpg";
import NewGroxifiLogo from "../assets/NewGroxifiLogo.png";

import RegistrationForm from "./RegistrationForm";
import AgronomistForm from "./AgronomistForm";

export default function RegistrationSelector() {
  const [selectedProfile, setSelectedProfile] = useState("");

  const profiles = [
    {
      id: "farmer",
      title: "Register",
      description: "Register ",
      icon: Tractor,
    },
    {
      id: "agronomist",
      title: "Agronomist/Scientist",
      description: "Register as an agriculture expert",
      icon: GraduationCap,
    },
  ];

  return (
    <div
      className="relative min-h-screen w-full"
      style={{
        backgroundImage: `url("${agricultureBg}")`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        backgroundAttachment: "fixed",
      }}
    >
      {/* Transparent Background Overlay */}

      <div className="min-h-screen bg-white/30 px-4 py-8 md:py-12">
        {/* Logo Section */}

        <div className="w-full flex justify-center items-center mb-4">
          {/* Tagline */}

          <div className="w-full flex flex-col items-center justify-center text-center pt-6">
            {/* Groxifi Logo */}
            <div className="w-full flex justify-center mb-4">
              <img
                src={NewGroxifiLogo}
                alt="Groxifi Logo"
                className="w-56 md:w-72 h-auto object-contain"
              />
            </div>

            {/* Tagline */}
            <p className="text-sm font-semibold tracking-[4px] text-green-950 mb-3">
              GROW TOGETHER • GROW BETTER
            </p>

            {/* Heading */}
            <h1 className="text-4xl md:text-6xl font-extrabold text-green-950">
              Welcome to
              <span className="text-green-700"> Groxifi</span>
            </h1>

            {/* Description */}
            <p className="text-lg text-green-950 mt-3">
              Connecting farmers and agricultural experts
            </p>
          </div>
        </div>

        {/* Profile Selection Container */}

        <div className="relative mx-auto mt-16 max-w-6xl rounded-[32px] border border-white/70 bg-white/75 px-5 pb-10 pt-12 shadow-2xl backdrop-blur-md md:px-10">
          {/* Top Sprout Icon */}

          <div className="absolute -top-9 left-1/2 flex h-18 w-18 -translate-x-1/2 items-center justify-center rounded-full border-4 border-white bg-green-100 shadow-lg">
            <Sprout size={34} className="text-green-700" />
          </div>

          {/* Profile Heading */}

          <div className="text-center">
            <h2 className="text-3xl font-extrabold text-green-950 md:text-4xl">
              Choose Your Profile
            </h2>

            <p className="mt-3 text-gray-600">
              Select your registration category to get started
            </p>
          </div>

          {/* Profile Cards */}

          <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2">
            {profiles.map((profile) => {
              const Icon = profile.icon;

              const isSelected = selectedProfile === profile.id;

              return (
                <button
                  key={profile.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedProfile(profile.id)}
                  className={`
                    relative overflow-hidden rounded-3xl
                    border-2 px-6 py-8 text-center
                    shadow-lg transition-all duration-300
                    hover:-translate-y-1 hover:shadow-xl

                    ${
                      isSelected
                        ? "border-green-600 bg-green-50/90"
                        : "border-gray-200 bg-white/90 hover:border-green-400"
                    }
                  `}
                >
                  {/* Selection Check Icon */}

                  <div
                    className={`
                      absolute right-5 top-5
                      flex h-8 w-8 items-center
                      justify-center rounded-full

                      ${
                        isSelected
                          ? "bg-green-600 text-white"
                          : "border-2 border-gray-300 bg-white"
                      }
                    `}
                  >
                    {isSelected && <Check size={20} />}
                  </div>

                  {/* Decorative Bottom Background */}

                  <div className="pointer-events-none absolute bottom-0 left-0 h-16 w-full bg-gradient-to-r from-lime-200/70 to-green-200/60" />

                  {/* Card Content */}

                  <div className="relative z-10">
                    {/* Profile Icon */}

                    <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-br from-lime-100 to-green-200">
                      <Icon
                        size={48}
                        strokeWidth={2}
                        className="text-green-700"
                      />
                    </div>

                    {/* Profile Title */}

                    <h3 className="mt-6 text-2xl font-bold text-green-950">
                      {profile.title}
                    </h3>

                    {/* Description */}

                    <p className="mt-3 text-gray-600">{profile.description}</p>

                    {/* Register Button Design */}

                    <div
                      className={`
                        mx-auto mt-8 flex max-w-sm
                        items-center justify-center gap-3
                        rounded-full px-6 py-4 font-bold
                        transition-all duration-300

                        ${
                          isSelected
                            ? "bg-gradient-to-r from-green-900 to-green-600 text-white"
                            : "border border-green-300 bg-white text-green-950"
                        }
                      `}
                    >
                      {isSelected ? (
                        <>
                          Selected
                          <Check size={20} />
                        </>
                      ) : (
                        <>
                          Register Now
                          <ArrowRight size={20} />
                        </>
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Farmer Registration Form */}

        {selectedProfile === "farmer" && (
          <div className="mx-auto mt-10 max-w-6xl rounded-3xl bg-white/95 p-4 shadow-xl md:p-8">
            <RegistrationForm />
          </div>
        )}

        {/* Agronomist Registration Form */}

        {selectedProfile === "agronomist" && (
          <div className="mx-auto mt-10 max-w-6xl rounded-3xl bg-white/95 p-4 shadow-xl md:p-8">
            <AgronomistForm />
          </div>
        )}

        {/* Footer */}

        <footer className="mt-10 text-center text-sm font-medium text-green-950">
          © {new Date().getFullYear()} Groxifi. All Rights Reserved.
        </footer>
      </div>
    </div>
  );
}
