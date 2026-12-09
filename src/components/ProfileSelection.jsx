import {
  Sprout,
  GraduationCap,
  ArrowRight,
  Check,
  Circle,
  Tractor,
} from "lucide-react";

export default function ProfileSelection({
  selectedProfile,
  setSelectedProfile,
}) {
  const profiles = [
    {
      id: "farmer",
       title: "Agronomist/Scientist",
      description: "Register",
      image: "/images/farmer.png",
      icon: Tractor,
    },
    {
      id: "agronomist",
      title: "Agronomist/Scientist",
      description: "Register as an agriculture expert",
      image: "/images/agronomist.png",
      icon: GraduationCap,
    },
  ];

  return (
    <section className="profile-section">

      <div className="section-icon">
        <Sprout size={36} />
      </div>

      <div className="text-center mb-9">
        <h2 className="text-3xl md:text-4xl font-extrabold text-green-950">
          Choose Your Profile
        </h2>

        <p className="mt-3 text-gray-700 text-base md:text-lg">
          Select your registration category to get started
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-7">

        {profiles.map((profile) => {
          const Icon = profile.icon;

          const isSelected =
            selectedProfile === profile.id;

          return (
            <button
              type="button"
              key={profile.id}
              aria-pressed={isSelected}
              onClick={() =>
                setSelectedProfile(profile.id)
              }
              className={`profile-card ${
                isSelected ? "active-card" : ""
              }`}
            >

              {/* Selection Icon */}

              <div className="absolute top-5 right-5">
                {isSelected ? (
                  <div className="bg-green-600 text-white rounded-full p-2">
                    <Check size={22} />
                  </div>
                ) : (
                  <Circle
                    size={32}
                    className="text-gray-300"
                  />
                )}
              </div>

              {/* Profile Image */}

              <div className="profile-image">

                <Icon
                  size={50}
                  className="text-green-700"
                />

                <img
                  src={profile.image}
                  alt={profile.title}
                  onError={(e) => {
                    e.currentTarget.style.display =
                      "none";
                  }}
                />

              </div>

              {/* Profile Title */}

              <h3 className="relative z-10 text-2xl font-bold text-green-950">
                {profile.title}
              </h3>

              <p className="relative z-10 text-gray-700 mt-2 mb-7">
                {profile.description}
              </p>

              {/* Register Button */}

              <div
                className={`profile-button ${
                  isSelected ? "selected-button" : ""
                }`}
              >
                {isSelected
                  ? "Selected"
                  : "Register Now"}

                {isSelected ? (
                  <Check size={22} />
                ) : (
                  <ArrowRight size={22} />
                )}
              </div>

              {/* Decorative Green Waves */}

              <div className="card-wave wave-one" />
              <div className="card-wave wave-two" />

            </button>
          );
        })}

      </div>

    </section>
  );
}