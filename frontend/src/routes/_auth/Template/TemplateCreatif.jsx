import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react';
import { useCVStore } from "@/store/cv_store.js";

function TemplateCreatif({ primaryColor = "#F59E0B", accentColor = "#EF4444" }) {
  const infos = useCVStore(s => s.infosPersonnelles);
  const objectifs = useCVStore(s => s.objectif);
  const competences = useCVStore(s => s.competences);
  const experiences = useCVStore(s => s.experiences);
  const formations = useCVStore(s => s.formations);
  const langues = useCVStore(s => s.langues);
  const interets = useCVStore(s => s.interets);

  return (
    <div className="w-full max-w-3xl mx-auto bg-white rounded-xl shadow-lg overflow-hidden font-sans text-gray-800">
      {/* Header coloré */}
      <div className="bg-gradient-to-r from-yellow-400 to-red-500 text-white p-6 flex items-center gap-6">
        {infos.photo && (
          <img src={infos.photo} alt="Profil" className="w-24 h-24 rounded-full border-2 border-white object-cover" />
        )}
        <div>
          <h1 className="text-3xl font-bold">{infos.nom}</h1>
          <p className="text-lg">{infos.poste}</p>
          <p className="text-sm">{infos.email} | {infos.telephone}</p>
          {infos.adresse && <p className="text-sm">{infos.adresse}</p>}
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Objectif */}
        {objectifs && (
          <div>
            <h2 className="text-xl font-semibold" style={{ color: primaryColor }}>Objectif</h2>
            <p className="mt-2">{objectifs}</p>
          </div>
        )}

        {/* Compétences en badges */}
        {competences.length > 0 && (
          <div>
            <h2 className="text-xl font-semibold" style={{ color: primaryColor }}>Compétences</h2>
            <div className="mt-2 flex flex-wrap gap-2">
              {competences.map(c => (
                <span key={c.id} className="px-3 py-1 rounded-full text-sm font-medium" style={{ backgroundColor: accentColor, color: "white" }}>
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
                <li key={e.id} className="p-4 border-l-4 border-yellow-400 bg-yellow-50 rounded-md">
                  <h3 className="font-semibold">{e.poste} - {e.entreprise}</h3>
                  <p className="text-sm">{e.debut} - {e.fin}</p>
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
                <li key={i} className="p-4 border-l-4 border-red-400 bg-red-50 rounded-md">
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
                  <span key={idx} className="px-3 py-1 bg-red-200 rounded-full text-sm">{i}</span>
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
    </div>
  );
}
export const Route = createFileRoute('/_auth/Template/TemplateCreatif')({
  component: TemplateCreatif,
})
export default TemplateCreatif;