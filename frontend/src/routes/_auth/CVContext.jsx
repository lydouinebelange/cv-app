import { createContext, useContext, useState } from "react";

// On garde un nom clair et cohérent
const CVContext = createContext();

export const CVProvider = ({ children }) => {
  const [cvData, setCvData] = useState({
    infos_personnelles: { nom: "", email: "", tel: "" },
    experiences: [],
    formations: [],
    competences: [],
    objectifs: "",
    langues: [],
    centre_interet: [],
    projets: []
  });

  return (
    <CVContext.Provider value={{ cvData, setCvData }}>
      {children}
    </CVContext.Provider>
  );
};

export const useCV = () => useContext(CVContext);
