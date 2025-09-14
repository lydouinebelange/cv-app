import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useCVStore } from "../../store/cv_store.js";

export const Route = createFileRoute("/_auth/langues")({
  component: Langues,
});

export default function Langues() {
  
  const langues = useCVStore((s) => s.langues);
  const setLangues = useCVStore((s) => s.setLangues);

  //  États temporaires pour ajouter une nouvelle langue
  const [nouvelleLangue, setNouvelleLangue] = useState("");
  const [niveauLangue, setNiveauLangue] = useState("Débutant");

  const niveaux = ["Débutant", "Intermédiaire", "Avancé", "Bilingue"];

  // Ajouter une langue
  const addLangue = () => {
    if (!nouvelleLangue) return;
    const updated = [...langues, { nom: nouvelleLangue, niveau: niveauLangue }];
    setLangues(updated); 
    setNouvelleLangue("");
    setNiveauLangue("Débutant");
  };

  // Supprimer une langue
  const deleteLangue = (index) => {
    const updated = langues.filter((_, i) => i !== index);
    setLangues(updated);
  };

  // Sauvegarder manuellement (optionnel)
  const saveLangues = () => {
    setLangues(langues);
    console.log("✅ Langues sauvegardées :", langues);
    alert("Langues sauvegardées !");
  };

  return (
    <div className="max-w-2xl mx-auto bg-white shadow-lg rounded-xl p-6 flex flex-col gap-6">
      <h2 className="text-2xl font-bold text-gray-800">Langues parlées</h2>

      {/* Ajouter une langue */}
      <div className="flex gap-3">
        <input
          type="text"
          placeholder="Nouvelle langue"
          value={nouvelleLangue}
          onChange={(e) => setNouvelleLangue(e.target.value)}
          className="flex-1 border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-indigo-500"
        />
        <select
          value={niveauLangue}
          onChange={(e) => setNiveauLangue(e.target.value)}
          className="border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-indigo-500"
        >
          {niveaux.map((n) => (
            <option key={n} value={n}>
              {n}
            </option>
          ))}
        </select>
        <button
          onClick={addLangue}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg transition"
        >
          Ajouter
        </button>
      </div>

      {/* Liste des langues */}
      <div className="flex flex-col gap-2">
        {langues.map((l, i) => (
          <div
            key={i}
            className="flex justify-between items-center bg-gray-50 p-2 rounded-lg shadow-sm"
          >
            <span>
              {l.nom} - {l.niveau}
            </span>
            <button
              onClick={() => deleteLangue(i)}
              className="text-red-500 font-bold"
            >
              Supprimer
            </button>
          </div>
        ))}
      </div>

      {/* Sauvegarder */}
      <button
        onClick={saveLangues}
        className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg shadow-md transition self-end mt-4"
      >
        Sauvegarder
      </button>
    </div>
  );
}
