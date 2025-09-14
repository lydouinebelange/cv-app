import { createFileRoute } from '@tanstack/react-router';
import { useState } from 'react';
import { useCVStore } from "@/store/cv_store.js";

export const Route = createFileRoute('/_auth/ModernTemplate')({
  component: ModernTemplate,
});

function ModernTemplate({ primaryColor = "#10B981", accentColor = "#059669" }) {
  const infos = useCVStore((s) => s.infosPersonnelles) || {};
  const objectifs = useCVStore((s) => s.objectif) || "";
  const competences = useCVStore((s) => s.competences) || [];
  const experiences = useCVStore((s) => s.experiences) || [];
  const formations = useCVStore((s) => s.formations) || [];
  const langues = useCVStore((s) => s.langues) || [];
  const interets = useCVStore((s) => s.interets) || [];

  return (
    <div className="w-full max-w-5xl mx-auto bg-white shadow-2xl rounded-xl overflow-hidden font-sans text-gray-800 flex flex-col md:flex-row">
      
      {/* PARTIE GAUCHE */}
      <div className="md:w-1/3 bg-gray-50 p-6 flex flex-col items-center gap-6 relative">
        {infos.photo && (
          <img src={infos.photo} alt="Profil" className="w-32 h-32 rounded-full border-4 border-gray-300 object-cover" />
        )}
        <div className="text-center">
          <h1 className="text-2xl font-bold">{infos.nom}</h1>
          <p className="text-md text-gray-600">{infos.poste}</p>
          <p className="text-sm mt-1">{infos.email} | {infos.telephone}</p>
          {infos.adresse && <p className="text-sm">{infos.adresse}</p>}
        </div>

        {/* Compétences */}
        {competences.length > 0 && (
          <div className="w-full mt-4">
            <h2 className="text-lg font-semibold mb-2" style={{ color: primaryColor }}>Compétences</h2>
            <div className="flex flex-col gap-3">
              {competences.map(c => (
                <div key={c.id}>
                  <p className="text-sm font-medium">{c.name}</p>
                  <div className="w-full h-2 bg-gray-200 rounded-full mt-1">
                    <div className="h-2 rounded-full transition-all duration-500" style={{ width: `${c.level}%`, backgroundColor: accentColor }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Langues */}
        {langues.length > 0 && (
          <div className="w-full mt-4">
            <h2 className="text-lg font-semibold mb-2" style={{ color: primaryColor }}>Langues</h2>
            <ul className="list-disc list-inside text-sm">
              {langues.map((l, i) => <li key={i}>{l.nom} - {l.niveau}</li>)}
            </ul>
          </div>
        )}

        {/* Centres d’intérêt */}
        {interets.length > 0 && (
          <div className="w-full mt-4">
            <h2 className="text-lg font-semibold mb-2" style={{ color: primaryColor }}>Centres d’intérêt</h2>
            <div className="flex flex-wrap gap-2">
              {interets.map((i, idx) => (
                <span key={idx} className="px-3 py-1 bg-gray-200 rounded-full text-sm">{i}</span>
              ))}
            </div>
          </div>
        )}

        {/* TRAIT VERTICAL */}
        <div className="hidden md:block absolute top-0 right-0 h-full w-0.5 bg-gray-300"></div>
      </div>

      {/* PARTIE DROITE */}
      <div className="md:w-2/3 p-6 flex flex-col gap-6">
        
        {/* Objectif */}
        {objectifs && (
          <div>
            <h2 className="text-xl font-semibold mb-2" style={{ color: primaryColor }}>Objectif</h2>
            <p className="text-sm">{objectifs}</p>
          </div>
        )}

        {/* Expériences */}
        {experiences.length > 0 && (
          <div>
            <h2 className="text-xl font-semibold mb-2" style={{ color: primaryColor }}>Expériences</h2>
            <ul className="space-y-4">
              {experiences.map(exp => (
                <li key={exp.id} className="p-4 bg-gray-50 border-l-4 border-green-500 rounded-md">
                  <h3 className="font-semibold">{exp.poste} - {exp.entreprise}</h3>
                  <p className="text-sm text-gray-600">{exp.debut} - {exp.fin}</p>
                  <p className="mt-1 text-sm">{exp.description}</p>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Formations */}
        {formations.length > 0 && (
          <div>
            <h2 className="text-xl font-semibold mb-2" style={{ color: primaryColor }}>Formations</h2>
            <ul className="space-y-4">
              {formations.map((f, i) => (
                <li key={i} className="p-4 bg-gray-50 border-l-4 border-green-500 rounded-md">
                  <h3 className="font-semibold">{f.titre} - {f.etablissement}</h3>
                  <p className="text-sm text-gray-600">{f.dateDebut} - {f.dateFin}</p>
                  {f.description && <p className="mt-1 text-sm">{f.description}</p>}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Footer */}
        <footer className="text-center text-gray-500 text-sm mt-6 border-t pt-4">
          CV généré avec <span style={{ color: accentColor }}>IntelligentCV</span>
        </footer>
      </div>
    </div>
  );
}
export default ModernTemplate
