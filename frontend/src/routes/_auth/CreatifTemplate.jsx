import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react';
import { useCVStore } from "@/store/cv_store.js";

export const Route = createFileRoute('/_auth/CreatifTemplate')({
  component: TemplateCreatif,
})

function TemplateCreatif({ primaryColor = "#F59E0B", accentColor = "#EF4444" }) {
  const infos = useCVStore((s) => s.infosPersonnelles) || {};
  const objectifs = useCVStore((s) => s.objectif) || "";
  const competences = useCVStore((s) => s.competences) || [];
  const experiences = useCVStore((s) => s.experiences) || [];
  const formations = useCVStore((s) => s.formations) || [];
  const langues = useCVStore((s) => s.langues) || [];
  const interets = useCVStore((s) => s.interets) || [];

  return (
    <div className="w-full max-w-5xl mx-auto bg-white rounded-xl shadow-2xl overflow-hidden font-sans text-gray-800 flex flex-col md:flex-row">
      
      {/* PARTIE GAUCHE */}
      <div className="md:w-1/3 bg-gradient-to-b from-yellow-100 to-red-100 p-6 flex flex-col items-center gap-6 relative">
        {infos.photo && (
          <img src={infos.photo} alt="Profil" className="w-28 h-28 rounded-full border-2 border-white object-cover" />
        )}
        <div className="text-center">
          <h1 className="text-2xl font-bold">{infos.nom}</h1>
          <p className="text-md text-gray-700">{infos.poste}</p>
          <p className="text-sm mt-1">{infos.email} | {infos.telephone}</p>
          {infos.adresse && <p className="text-sm">{infos.adresse}</p>}
        </div>

        {/* Compétences */}
        {competences.length > 0 && (
          <div className="w-full mt-4">
            <h2 className="text-lg font-semibold mb-2" style={{ color: primaryColor }}>Compétences</h2>
            <div className="flex flex-wrap gap-2">
              {competences.map(c => (
                <span key={c.id} className="px-3 py-1 rounded-full text-sm font-medium transition-transform hover:scale-105" style={{ backgroundColor: accentColor, color: "white" }}>
                  {c.name} ({c.level}%)
                </span>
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
                <span key={idx} className="px-3 py-1 bg-red-200 rounded-full text-sm">{i}</span>
              ))}
            </div>
          </div>
        )}

        {/* TRAIT VERTICAL */}
        <div className="hidden md:block absolute top-0 right-0 h-full w-1 bg-gradient-to-b from-yellow-400 to-red-400 opacity-60"></div>
      </div>

      {/* PARTIE DROITE */}
      <div className="md:w-2/3 p-6 flex flex-col gap-6">
        
        {/* Objectif */}
        {objectifs && (
          <div>
            <h2 className="text-xl font-bold mb-2" style={{ color: primaryColor }}>Objectif</h2>
            <p className="text-sm">{objectifs}</p>
          </div>
        )}

        {/* Expériences */}
        {experiences.length > 0 && (
          <div>
            <h2 className="text-xl font-bold mb-2" style={{ color: primaryColor }}>Expériences</h2>
            <ul className="space-y-4">
              {experiences.map(e => (
                <li key={e.id} className="p-4 border-l-4 border-yellow-400 bg-yellow-50 rounded-md hover:shadow-md transition-shadow">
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
            <h2 className="text-xl font-bold mb-2" style={{ color: primaryColor }}>Formations</h2>
            <ul className="space-y-4">
              {formations.map((f, i) => (
                <li key={i} className="p-4 border-l-4 border-red-400 bg-red-50 rounded-md hover:shadow-md transition-shadow">
                  <h3 className="font-semibold">{f.titre} - {f.etablissement}</h3>
                  <p className="text-sm">{f.dateDebut} - {f.dateFin}</p>
                  {f.description && <p className="mt-1">{f.description}</p>}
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

export default TemplateCreatif;
