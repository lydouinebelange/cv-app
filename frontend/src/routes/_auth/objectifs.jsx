import { createFileRoute } from '@tanstack/react-router'
import { useCVStore } from "../../store/cv_store.js";
import { useState, useEffect } from 'react';

// ⚡ Route
export const Route = createFileRoute('/_auth/objectifs')({
  component: Objectifs,
})

export default function Objectifs() {
  // Récupération depuis le store
  const objectifStore = useCVStore((s) => s.objectif);
  const setObjectifStore = useCVStore((s) => s.setObjectif);

  // État local pour gérer le textarea
  const [objectif, setObjectif] = useState("");

  // Charger la valeur stockée quand on arrive sur la page
  useEffect(() => {
    if (objectifStore) setObjectif(objectifStore);
  }, [objectifStore]);

  const handleSave = () => {
    setObjectifStore(objectif); // ✅ sauvegarde dans le store
    console.log("Objectif sauvegardé :", objectif);
    alert("Objectif sauvegardé !");
  };

  const handleDelete = () => {
    setObjectif("");
    setObjectifStore(""); // ✅ supprime du store aussi
    alert("Objectif supprimé !");
  };

  return (
    <div className="max-w-2xl mx-auto bg-white shadow-lg rounded-xl p-6 flex flex-col gap-6">
      <h2 className="text-2xl font-bold text-gray-800">Votre Objectif Professionnel</h2>
      
      <textarea
        value={objectif}
        onChange={(e) => setObjectif(e.target.value)}
        placeholder="Décrivez votre objectif professionnel..."
        className="w-full border border-gray-300 rounded-lg p-4 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-indigo-500 resize-none h-32"
      />

      <div className="flex gap-4 justify-end">
        <button
          onClick={handleDelete}
          className="bg-red-500 hover:bg-red-600 text-white font-semibold px-6 py-2 rounded-lg shadow-md transition"
        >
          Supprimer
        </button>
        <button
          onClick={handleSave}
          className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-2 rounded-lg shadow-md transition"
        >
          Sauvegarder
        </button>
      </div>
    </div>
  );
}
