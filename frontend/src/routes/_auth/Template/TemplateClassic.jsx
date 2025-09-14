import { createFileRoute } from '@tanstack/react-router';
import { useState } from 'react';
import { useCVStore } from "@/store/cv_store.js";

// -------------------------
// Composant du Template
// -------------------------
function ClassicTemplate({ primaryColor = "#1E40AF", accentColor = "#2563EB" }) {
  const infos = useCVStore((s) => s.infosPersonnelles);
  const objectifs = useCVStore((s) => s.objectif);
  const competences = useCVStore((s) => s.competences);
  const experiences = useCVStore((s) => s.experiences);
  const formations = useCVStore((s) => s.formations);
  const langues = useCVStore((s) => s.langues);
  const interets = useCVStore((s) => s.interets);

  return (
    <div className="w-full max-w-3xl mx-auto bg-white p-8 shadow-lg rounded-lg text-gray-800 font-sans">
      {/* Header */}
      <div className="flex items-center gap-6 mb-6 border-b pb-4">
        {infos.photo && (
          <img src={infos.photo} alt="Photo Profil" className="w-24 h-24 rounded-full object-cover border-2 border-gray-300" />
        )}
        <div>
          <h1 className="text-3xl font-bold">{infos.nom}</h1>
          <p className="text-lg text-gray-600">{infos.poste ?? ""}</p>
          <p className="text-sm mt-1">{infos.email} | {infos.telephone}</p>
          {infos.adresse && <p className="text-sm">{infos.adresse}</p>}
        </div>
      </div>

      {/* Objectif */}
      {objectifs && (
        <div className="mb-6">
          <h2 className="text-xl font-semibold" style={{ color: primaryColor }}>Objectif</h2>
          <p className="mt-2">{objectifs}</p>
        </div>
      )}

      {/* Compétences */}
      {competences.length > 0 && (
        <div className="mb-6">
          <h2 className="text-xl font-semibold" style={{ color: primaryColor }}>Compétences</h2>
          <div className="mt-2 flex flex-wrap gap-2">
            {competences.map((comp) => (
              <div key={comp.id} className="w-full mb-2">
                <p className="text-sm font-medium">{comp.name}</p>
                <div className="w-full bg-gray-200 h-2 rounded-full">
                  <div className="h-2 rounded-full" style={{ width: `${comp.level}%`, backgroundColor: accentColor }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Expériences */}
      {experiences.length > 0 && (
        <div className="mb-6">
          <h2 className="text-xl font-semibold" style={{ color: primaryColor }}>Expériences</h2>
          <div className="mt-2 flex flex-col gap-4">
            {experiences.map((exp) => (
              <div key={exp.id} className="p-4 border-l-4 border-gray-300 bg-gray-50 rounded-md">
                <h3 className="font-semibold">{exp.poste} - {exp.entreprise}</h3>
                <p className="text-sm text-gray-600">{exp.debut} - {exp.fin}</p>
                <p className="mt-1">{exp.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Formations */}
      {formations.length > 0 && (
        <div className="mb-6">
          <h2 className="text-xl font-semibold" style={{ color: primaryColor }}>Formations</h2>
          <div className="mt-2 flex flex-col gap-4">
            {formations.map((f, i) => (
              <div key={i} className="p-4 border-l-4 border-gray-300 bg-gray-50 rounded-md">
                <h3 className="font-semibold">{f.titre} - {f.etablissement}</h3>
                <p className="text-sm text-gray-600">{f.dateDebut} - {f.dateFin}</p>
                {f.description && <p className="mt-1">{f.description}</p>}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Langues & Centres d’intérêt */}
      <div className="mb-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        {langues.length > 0 && (
          <div>
            <h2 className="text-xl font-semibold" style={{ color: primaryColor }}>Langues</h2>
            <ul className="mt-2 list-disc list-inside">
              {langues.map((l, i) => <li key={i}>{l.nom} - {l.niveau}</li>)}
            </ul>
          </div>
        )}
        {interets.length > 0 && (
          <div>
            <h2 className="text-xl font-semibold" style={{ color: primaryColor }}>Centres d’intérêt</h2>
            <div className="mt-2 flex flex-wrap gap-2">
              {interets.map((i, idx) => (
                <span key={idx} className="px-3 py-1 bg-gray-200 rounded-full text-sm">{i}</span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="text-center text-gray-500 text-sm mt-6 border-t pt-4">
        CV généré avec <span style={{ color: accentColor }}>IntelligentCV</span>
      </footer>
    </div>
  );
}

// -------------------------
// Route TanStack Router
// -------------------------
export const Route = createFileRoute('/_auth/Template/TemplateClassic')({
  component: ClassicTemplate,
});

// Export default pour import classique
export default ClassicTemplate;
