import { createFileRoute } from '@tanstack/react-router';
import { useCVStore } from "@/store/cv_store.js";
import { useState } from 'react';

export const Route = createFileRoute('/_auth/templateClassic')({
  component: TemplateClassic,
})

function TemplateClassic({ primaryColor = "#1E40AF", accentColor = "#2563EB" }) {
  const infos = useCVStore((s) => s.infosPersonnelles) || {};
  const objectifs = useCVStore((s) => s.objectif) || "";
  const competences = useCVStore((s) => s.competences) || [];
  const experiences = useCVStore((s) => s.experiences) || [];
  const formations = useCVStore((s) => s.formations) || [];
  const langues = useCVStore((s) => s.langues) || [];
  const interets = useCVStore((s) => s.interets) || [];

  return (
    <div className="w-full max-w-3xl mx-auto bg-white shadow-xl rounded-xl p-8 font-sans text-gray-800 space-y-6">
      
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold">{infos.nom}</h1>
        {infos.poste && <p className="text-lg text-gray-700">{infos.poste}</p>}
        <p className="text-sm mt-1">{infos.email} | {infos.telephone}</p>
        {infos.adresse && <p className="text-sm">{infos.adresse}</p>}
      </div>

      {/* Objectif */}
      {objectifs && (
        <div>
          <h2 className="text-xl font-semibold" style={{ color: primaryColor }}>Objectif</h2>
          <p className="mt-2">{objectifs}</p>
        </div>
      )}

      {/* Compétences */}
      {competences.length > 0 && (
        <div>
          <h2 className="text-xl font-semibold" style={{ color: primaryColor }}>Compétences</h2>
          <div className="mt-2 flex flex-wrap gap-2">
            {competences.map(c => (
              <span
                key={c.id}
                className="px-3 py-1 rounded-full text-sm font-medium"
                style={{ backgroundColor: accentColor, color: "white" }}
              >
                {c.name} ({c.level}%)
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Expériences */}
      {experiences.length > 0 && (
        <div>
          <h2 className="text-xl font-semibold" style={{ color: primaryColor }}>Expériences</h2>
          <ul className="mt-2 space-y-4">
            {experiences.map(e => (
              <li
                key={e.id}
                className="p-4 border-l-4 border-blue-500 bg-blue-50 rounded-md hover:shadow-md transition-shadow"
              >
                <h3 className="font-semibold">{e.poste} - {e.entreprise}</h3>
                <p className="text-sm text-gray-600">{e.debut} - {e.fin}</p>
                <p className="mt-1">{e.description}</p>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Formations */}
      {formations.length > 0 && (
        <div>
          <h2 className="text-xl font-semibold" style={{ color: primaryColor }}>Formations</h2>
          <ul className="mt-2 space-y-4">
            {formations.map((f, i) => (
              <li
                key={i}
                className="p-4 border-l-4 border-blue-500 bg-blue-50 rounded-md hover:shadow-md transition-shadow"
              >
                <h3 className="font-semibold">{f.titre} - {f.etablissement}</h3>
                <p className="text-sm">{f.dateDebut} - {f.dateFin}</p>
                {f.description && <p className="mt-1">{f.description}</p>}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Langues & Centres d’intérêt */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {langues.length > 0 && (
          <div>
            <h2 className="text-xl font-semibold" style={{ color: primaryColor }}>Langues</h2>
            <ul className="mt-2 list-disc list-inside text-sm">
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

export default TemplateClassic;
