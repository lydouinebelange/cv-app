import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useCVStore = create(
  persist(
    (set) => ({
      
      expinfosPersonnelles: { nom: "", prenom: "", email: "", telephone: "", photo: "" },eriences: [],
      formations: [],
      competences: [],
      objectifs: "",
      centre_interet: [],
      langues: [],
      projets: [],
      setInfosPersonnelles: (data) => set((state) => ({ infosPersonnelles: { ...state.infosPersonnelles, ...data } })),
      setExperiences: (data) => set({ experiences: data }),
      setFormations: (data) => set({ formations: data }),
      setCompetences: (data) => set({ competences: data }),
      setObjectifs: (data) => set({ objectifs: data }),
      setCentreInteret: (data) => set({ centre_interet: data}),
      setLangues: (data) => set({ langues: data}),
      setProjets: (data) => set({ projets: data}),
    }),
    { name: "cv-storage" } // clé dans localStorage
  )
);
