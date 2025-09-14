import { createFileRoute } from '@tanstack/react-router'
import { useState } from "react";
import { Plus, Trash2, Save } from "lucide-react";
import { useCVStore } from "../../store/cv_store.js";

export const Route = createFileRoute('/_auth/experiences')({
  component: RouteComponent,
})


export default function Experiences() {
  // Récupère les données et setter depuis le store
  const experiences = useCVStore((s) => s.experiences);
  const setExperiences = useCVStore((s) => s.setExperiences);


  // Ajouter une nouvelle expérience
  const addExperience = () => {
    setExperiences([
      ...experiences,
      {
        id: Date.now(),
        poste: "",
        entreprise: "",
        debut: "",
        fin: "",
        description: "",
      },
    ]);
  };

  // Modifier les champs
  const handleChange = (id, field, value) => {
    setExperiences(
      experiences.map((exp) =>
        exp.id === id ? { ...exp, [field]: value } : exp
      )
    );
  };

  // Supprimer une expérience
  const deleteExperience = (id) => {
    setExperiences(experiences.filter((exp) => exp.id !== id));
  };

  // Sauvegarder (simulation backend)
  const saveExperience = (id) => {
    const exp = experiences.find((e) => e.id === id);
    console.log("Expérience sauvegardée :", exp);
    alert("Expérience sauvegardée ✅");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 py-10 px-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
          Expériences Professionnelles
        </h2>

        {experiences.map((exp, index) => (
          <div
            key={exp.id}
            className="bg-white shadow-lg rounded-2xl p-6 mb-6 border border-gray-200"
          >
            <h3 className="text-xl font-semibold text-gray-700 mb-4">
              Expérience {index + 1}
            </h3>

            {/* Poste & Entreprise */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Poste occupé *"
                value={exp.poste}
                onChange={(e) =>
                  handleChange(exp.id, "poste", e.target.value)
                }
                className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-400 w-full"
              />
              <input
                type="text"
                placeholder="Entreprise *"
                value={exp.entreprise}
                onChange={(e) =>
                  handleChange(exp.id, "entreprise", e.target.value)
                }
                className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-400 w-full"
              />
            </div>

            {/* Dates */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
              <div>
                <label className="block text-gray-600 text-sm mb-1">
                  Date de début
                </label>
                <input
                  type="date"
                  value={exp.debut}
                  onChange={(e) =>
                    handleChange(exp.id, "debut", e.target.value)
                  }
                  className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-400 w-full"
                />
              </div>
              <div>
                <label className="block text-gray-600 text-sm mb-1">
                  Date de fin
                </label>
                <input
                  type="date"
                  value={exp.fin}
                  onChange={(e) =>
                    handleChange(exp.id, "fin", e.target.value)
                  }
                  className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-400 w-full"
                />
              </div>
            </div>

            {/* Description */}
            <textarea
              placeholder="Tâches et réalisations *"
              value={exp.description}
              onChange={(e) =>
                handleChange(exp.id, "description", e.target.value)
              }
              className="mt-4 p-3 border rounded-lg focus:ring-2 focus:ring-blue-400 w-full h-28 resize-none"
            ></textarea>

            {/* Boutons */}
            <div className="flex justify-end gap-3 mt-4">
              <button
                onClick={() => deleteExperience(exp.id)}
                className="flex items-center gap-2 px-4 py-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition"
              >
                <Trash2 size={18} /> Supprimer
              </button>
              <button
                onClick={() => saveExperience(exp.id)}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              >
                <Save size={18} /> Sauvegarder
              </button>
            </div>
          </div>
        ))}

        {/* Ajouter nouvelle expérience */}
        <div className="flex justify-center">
          <button
            onClick={addExperience}
            className="flex items-center gap-2 px-6 py-3 bg-green-500 text-white rounded-full shadow-lg hover:bg-green-600 transition"
          >
            <Plus size={20} /> Ajouter une expérience
          </button>
        </div>
      </div>
    </div>
  );
}
