// import RegistrationSelector from "./components/RegistrationSelector";

// function App() {
//   return <RegistrationSelector />;
// }

// export default App;

// import { useState } from "react";

// import RegistrationSelector from "./components/RegistrationSelector";
// import RegistrationForm from "./components/RegistrationForm";
// import AgronomistForm from "./components/AgronomistForm";

// export default function App() {

//   const [registrationType, setRegistrationType] =
//     useState(null);

//   return (
//     <>
//       {!registrationType && (
//         <RegistrationSelector
//           onSelect={setRegistrationType}
//         />
//       )}

//       {registrationType === "farmer" && (
//         <RegistrationForm
//           onBack={() => setRegistrationType(null)}
//         />
//       )}

//       {registrationType === "agronomist" && (
//         <AgronomistForm
//           onBack={() => setRegistrationType(null)}
//         />
//       )}
//     </>
//   );
// }

import { useState } from "react";

import RegistrationSelector from "./components/RegistrationSelector";
import RegistrationForm from "./components/RegistrationForm";
import AgronomistForm from "./components/AgronomistForm";

export default function App() {
  const [selectedProfile, setSelectedProfile] = useState("");

  if (selectedProfile === "farmer") {
    return (
      <RegistrationForm
        onBack={() => setSelectedProfile("")}
      />
    );
  }

  if (selectedProfile === "agronomist") {
    return (
      <AgronomistForm
        onBack={() => setSelectedProfile("")}
      />
    );
  }

  return (
    <RegistrationSelector
      onSelect={setSelectedProfile}
    />
  );
}
