import { createFileRoute } from '@tanstack/react-router'
import { useState } from "react";
export const Route = createFileRoute('/_auth/centre_interet')({
  component: RouteComponent,
})

export default function CentresInteret() {
  const [interets, setInterets] = useState([]);
  const [nouvelInteret, setNouvelInteret] = useState("");

  const addInteret = () => {
    if (!nouvelInteret.trim()) return;
    setInterets([...interets, nouvelInteret.trim()]);
    setNouvelInteret("");
  };

  const deleteInteret = (index) => {
    const updated = [...interets];
    updated.splice(index, 1);
    setInterets(updated);
  };

  const saveInterets = () => {
    console.log({ interets });
    alert("Centres d’intérêt sauvegardés !");
  };

  return (
    <div className="max-w-2xl mx-auto bg-white shadow-lg rounded-xl p-6 flex flex-col gap-6">
      <h2 className="text-2xl font-bold text-gray-800">Centres d’intérêt</h2>

      {/* Ajouter un centre d’intérêt */}
      <div className="flex gap-3">
        <input
          type="text"
          placeholder="Ajouter un centre d’intérêt"
          value={nouvelInteret}
          onChange={(e) => setNouvelInteret(e.target.value)}
          className="flex-1 border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-indigo-500"
        />
        <button
          onClick={addInteret}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg transition"
        >
          Ajouter
        </button>
      </div>

      {/* Liste des centres d’intérêt */}
      <div className="flex flex-wrap gap-2">
        {interets.map((i, index) => (
          <div key={index} className="flex items-center bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full gap-2">
            <span>{i}</span>
            <button onClick={() => deleteInteret(index)} className="font-bold text-red-500">×</button>
          </div>
        ))}
      </div>

      {/* Bouton sauvegarder */}
      <button
        onClick={saveInterets}
        className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg shadow-md transition self-end mt-4"
      >
        Sauvegarder
      </button>
    </div>
  );
}
