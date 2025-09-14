import { createFileRoute } from '@tanstack/react-router';
import { Trash2, Save, Plus } from "lucide-react";
import { useCVStore } from "../../store/cv_store.js";

export const Route = createFileRoute('/_auth/formations')({
  component: Formations,
})

export default function Formations() {
  const formations = useCVStore((s) => s.formations);
  const setFormations = useCVStore((s) => s.setFormations);

  const handleChange = (index, field, value) => {
    const newFormations = [...formations];
    newFormations[index][field] = value;
    setFormations(newFormations);
  };

  const addFormation = () => {
    setFormations([
      ...formations,
      { titre: "", etablissement: "", dateDebut: "", dateFin: "", description: "" }
    ]);
  };

  const removeFormation = (index) => {
    setFormations(formations.filter((_, i) => i !== index));
  };

  const saveFormation = (index) => {
    const formation = formations[index];
    console.log("✅ Formation sauvegardée :", formation);
    alert("Formation sauvegardée avec succès !");
  };

  return (
    <div className="flex flex-col gap-6 p-4">
      {formations.map((f, index) => (
        <div key={index} className="bg-white rounded-2xl shadow-md p-6 border border-gray-200 transition hover:shadow-lg">
          <h3 className="text-xl font-semibold text-gray-700 mb-4">Formation {index + 1}</h3>

          <input
            type="text"
            placeholder="Intitulé / Diplôme"
            value={f.titre}
            onChange={(e) => handleChange(index, "titre", e.target.value)}
            className="w-full mb-3 p-3 border rounded-lg focus:ring-2 focus:ring-indigo-200 focus:border-indigo-500"
          />

          <input
            type="text"
            placeholder="Établissement"
            value={f.etablissement}
            onChange={(e) => handleChange(index, "etablissement", e.target.value)}
            className="w-full mb-3 p-3 border rounded-lg focus:ring-2 focus:ring-indigo-200 focus:border-indigo-500"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-700">Date de début</label>
              <input
                type="date"
                value={f.dateDebut}
                onChange={(e) => handleChange(index, "dateDebut", e.target.value)}
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-200 focus:border-indigo-500"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-700">Date de fin</label>
              <input
                type="date"
                value={f.dateFin}
                onChange={(e) => handleChange(index, "dateFin", e.target.value)}
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-200 focus:border-indigo-500"
              />
            </div>
          </div>

          <input
            type="text"
            placeholder="Description (facultatif)"
            value={f.description}
            onChange={(e) => handleChange(index, "description", e.target.value)}
            className="w-full mb-3 p-3 border rounded-lg focus:ring-2 focus:ring-indigo-200 focus:border-indigo-500"
          />

          <div className="flex gap-3 justify-end">
            <button
              onClick={() => removeFormation(index)}
              className="flex items-center gap-2 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
            >
              <Trash2 size={18} /> Supprimer
            </button>
            <button
              onClick={() => saveFormation(index)}
              className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
            >
              <Save size={18} /> Sauvegarder
            </button>
          </div>
        </div>
      ))}

      <button
        onClick={addFormation}
        className="flex items-center justify-center gap-2 px-6 py-3 bg-green-500 text-white rounded-full shadow-lg hover:bg-green-600 transition mx-auto mt-4"
      >
        <Plus size={20} /> Ajouter une formation
      </button>
    </div>
  );
}
