import React from 'react';
import { createFileRoute, useNavigate, Link } from '@tanstack/react-router';
import { useState } from 'react';
import { User, Mail, Briefcase, BookOpen, Star, Globe, Folder, Plus, Eye } from 'lucide-react';


import InfosPersonnelles from "./infos_personnelles";
import Competences from './competences';
import Objectifs from './objectifs';
import Experiences from './experiences';
import Formations from './formations';
import Langues from './langues';
import CentresInteret from './centre_interet';

import { DndContext, closestCenter } from "@dnd-kit/core";
import {
  SortableContext,
  useSortable,
  arrayMove,
  verticalListSortingStrategy
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

export const Route = createFileRoute('/_auth/create')({
  component: CreateCV,
});

export default function CreateCV() {
  const navigate = useNavigate(); // pour navigation
  const [extraSections, setExtraSections] = useState([]);
  const [showExtraMenu, setShowExtraMenu] = useState(false);
  const [activeSection, setActiveSection] = useState("infos_personnelles");

  const baseSections = [
    { name: 'infos_personnelles', label: 'Informations personnelles', icon: <User /> },
    { name: 'experiences', label: 'Expériences', icon: <Briefcase /> },
    { name: 'formations', label: 'Formations', icon: <BookOpen /> },
    { name: 'competences', label: 'Compétences', icon: <Star /> },
    { name: 'objectifs', label: 'Objectifs', icon: <Mail /> },
  ];

    const optionalSections = [
    { name: 'langues', label: 'Langues parlées', icon: <Globe /> },
    { name: 'centre_interet', label: 'Centre d’intérêt', icon: <Star /> },
    { name: 'projets', label: 'Projets', icon: <Folder /> },
  ];


  const [allSections, setAllSections] = useState([...baseSections]);

  const toggleExtraSection = (sectionName) => {
    if (allSections.find(s => s.name === sectionName)) {
      setAllSections(allSections.filter(s => s.name !== sectionName));
      if (activeSection === sectionName) setActiveSection("infos_personnelles");
    } else {
      const secToAdd = optionalSections.find(s => s.name === sectionName);
      if (secToAdd) setAllSections([...allSections, secToAdd]);
    }
  };

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    const oldIndex = allSections.findIndex((s) => s.name === active.id);
    const newIndex = allSections.findIndex((s) => s.name === over.id);
    setAllSections(arrayMove(allSections, oldIndex, newIndex));
  };

  const renderSection = (name) => {
    switch (name) {
      case "infos_personnelles": return <InfosPersonnelles />;
      case "competences": return <Competences />;
      case "objectifs": return <Objectifs />;
      case "experiences": return <Experiences />;
      case "formations": return <Formations />;
      case "langues": return <Langues />;
      case "centre_interet": return <CentresInteret />;
      default: return null;
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-gray-50">
      {/* Sidebar */}
      <aside className="md:w-110 p-6 flex flex-col gap-4 bg-white shadow-md">
        <h2 className="text-xl font-bold mb-4">Sections du CV</h2>

        {/* Bouton Voir CV */}
      
        <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
          <SortableContext
            items={allSections.map(s => s.name)}
            strategy={verticalListSortingStrategy}
          >
            <div className="flex flex-col gap-6">
              {allSections.map((section) => (
                <SortableItem
                  key={section.name}
                  id={section.name}
                  label={section.label}
                  icon={section.icon}
                  onClick={() => setActiveSection(section.name)}
                />
              ))}
            </div>
          </SortableContext>
        </DndContext>

        {/* Ajouter plus */}
        
        <button
          onClick={() => setShowExtraMenu(!showExtraMenu)}
          className="flex items-center justify-center gap-8 bg-sky-700 text-white shadow rounded-xl px-4 py-2 hover:bg-sky-600 transition mt-4"
        >
          + Ajouter plus de sections
        </button>

        {showExtraMenu && (
          <div className="bg-white shadow-md rounded-xl mt-2 p-4 flex flex-col gap-2">
            {optionalSections.map((section) => (
              <label key={section.name} className="flex items-center gap-2 cursor-pointer hover:text-sky-700 transition">
                <input
                  type="checkbox"
                  checked={extraSections.includes(section.name)}
                                    onChange={() => toggleExtraSection(section.name)}
                  className="h-4 w-4"
                />
                <span className="flex items-center gap-2">{section.icon} {section.label}</span>
              </label>
            ))}
          </div>
        )}
        <Link href="/test" className="flex items-center justify-center gap-4  bg-green-500 text-white shadow rounded-xl px-4 py-2 hover:bg-green-600 transition mb-4 "
        >
        <Eye size={16} /> Voir mon CV
        </Link>
      
        </aside>

      {/* Prévisualisation */}
      <main className="flex-1 p-6 md:p-10 overflow-y-auto">
        <h2 className="text-2xl font-bold mb-6 text-center md:text-left">Aperçu du CV</h2>
        <div className="flex-1 bg-gray-50 p-6 rounded-lg shadow">
          {renderSection(activeSection)}
        </div>
      </main>
    </div>
  );
}

function SortableItem({ id, label, icon, onClick, onRemove }) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id });
  const style = { transform: CSS.Transform.toString(transform), transition };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="flex items-center justify-between px-3 py-2 rounded-lg shadow-sm bg-gray-100 hover:bg-indigo-50"
    >
      {/* Handle (6 points pour drag & drop) */}
      <div
        {...attributes}
        {...listeners}
        className="cursor-grab active:cursor-grabbing text-gray-400 hover:text-gray-600"
      >
        ⋮⋮
      </div>

      {/* Label (cliquable pour activer la section) */}
      <button onClick={onClick} className="flex-1 flex items-center gap-2 text-left px-2">
        <span className="text-sky-700">{icon}</span>
        <span className="font-medium text-gray-700">{label}</span>
      </button>

      
    </div>
  );
}

