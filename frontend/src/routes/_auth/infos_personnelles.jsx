import { createFileRoute } from "@tanstack/react-router";
import { useRef } from "react";
import { useCVStore } from "../../store/cv_store.js";


export const Route = createFileRoute("/_auth/infos_personnelles")({
  component: InfosPersonnelles,
});

const optionalFieldsList = [
  { id: "nationalite", label: "Nationalité" },
  { id: "linkedin", label: "LinkedIn" },
  { id: "facebook", label: "Facebook" },
  { id: "age", label: "Âge" },
  { id: "situation", label: "Situation matrimoniale" },
];

export default function InfosPersonnelles() {
  // 🔥 utilise des selectors (meilleure perf + pas d’objets entiers)
  const infosPersonnelles = useCVStore((s) => s.infosPersonnelles);
  const setInfosPersonnelles = useCVStore((s) => s.setInfosPersonnelles);

  const fileInputRef = useRef(null);

  // Utilitaire: convertir en base64 (persiste mieux que ObjectURL sur reload)
  const toBase64 = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });

  // Photo
  const handlePhotoUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const base64 = await toBase64(file);
    setInfosPersonnelles({ photo: base64 });
  };

  const handleRemovePhoto = () => setInfosPersonnelles({ photo: null });

  // Champs obligatoires
  const handleChange = (e) => {
    const { name, value } = e.target;
    setInfosPersonnelles({ [name]: value });
  };

  // Champs optionnels
  const handleAddField = (field) => {
    const current = infosPersonnelles.activeFields ?? [];
    if (!current.includes(field)) {
      setInfosPersonnelles({ activeFields: [...current, field] });
    }
  };

  const handleRemoveField = (field) => {
    const current = infosPersonnelles.activeFields ?? [];
    setInfosPersonnelles({
      activeFields: current.filter((f) => f !== field),
      [field]: "", // reset
    });
  };

  const activeFields = infosPersonnelles.activeFields ?? [];

  return (
    <div className="p-6 bg-white rounded-2xl shadow-lg w-full max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Infos Personnelles</h2>

      {/* Photo */}
      <div className="flex flex-col items-center mb-6">
        <div
          className="w-32 h-32 rounded-full border-2 border-dashed border-gray-300 flex items-center justify-center cursor-pointer overflow-hidden"
          onClick={() => fileInputRef.current?.click()}
        >
          {infosPersonnelles.photo ? (
            <img
              src={infosPersonnelles.photo}
              alt="Profil"
              className="w-full h-full object-cover"
            />
          ) : (
            <span className="text-gray-400">Choisir une photo</span>
          )}
        </div>
        <input
          type="file"
          ref={fileInputRef}
          className="hidden"
          accept="image/*"
          onChange={handlePhotoUpload}
        />
        {infosPersonnelles.photo && (
          <div className="flex gap-3 mt-3">
            <button
              onClick={() => fileInputRef.current?.click()}
              className="px-3 py-1 bg-blue-500 text-white rounded-lg hover:bg-sky-700"
            >
              Changer
            </button>
            <button
              onClick={handleRemovePhoto}
              className="px-3 py-1 bg-red-500 text-white rounded-lg hover:bg-red-600"
            >
              Retirer
            </button>
          </div>
        )}
      </div>

      {/* Champs obligatoires */}
      <div className="space-y-4">
        <input
          type="text"
          name="nom"
          placeholder="Nom complet *"
          className="w-full border rounded-lg p-3"
          value={infosPersonnelles.nom ?? ""}
          onChange={handleChange}
        />
        <input
          type="text"
          name="adresse"
          placeholder="Adresse *"
          className="w-full border rounded-lg p-3"
          value={infosPersonnelles.adresse ?? ""}
          onChange={handleChange}
        />
        <input
          type="email"
          name="email"
          placeholder="Email *"
          className="w-full border rounded-lg p-3"
          value={infosPersonnelles.email ?? ""}
          onChange={handleChange}
        />
        <input
          type="tel"
          name="telephone"
          placeholder="Numéro de téléphone *"
          className="w-full border rounded-lg p-3"
          value={infosPersonnelles.telephone ?? ""}
          onChange={handleChange}
        />
      </div>

      {/* Champs optionnels */}
      <div className="mt-6">
        <h3 className="text-lg font-semibold mb-3">Champs optionnels</h3>
        <div className="flex gap-3 mb-4">
          {optionalFieldsList.map((field) => (
            <button
              key={field.id}
              onClick={() => handleAddField(field.id)}
              className="px-3 py-1 text-sm bg-gray-100 border rounded-lg hover:bg-gray-200"
            >
              {field.label}
            </button>
          ))}
        </div>

        {(activeFields).map((field) => (
          <div key={field} className="flex items-center gap-2 mb-3">
            <input
              type="text"
              placeholder={optionalFieldsList.find((f) => f.id === field)?.label}
              className="flex-1 border rounded-lg p-3"
              value={infosPersonnelles[field] ?? ""}
              onChange={(e) => setInfosPersonnelles({ [field]: e.target.value })}
            />
            <button
              onClick={() => handleRemoveField(field)}
              className="px-2 py-1 text-sm bg-red-100 text-red-600 rounded-lg hover:bg-red-200"
            >
              ❌
            </button>
          </div>
        ))}
      </div>
       <div className="mt-6 flex justify-end">
        <button
          onClick={() => {
            console.log("✅ Données sauvegardées :", infosPersonnelles);
            alert("Infos personnelles sauvegardées !");
          }}
          className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
        >
          Sauvegarder
        </button>
      </div>
    </div>
  );
}
