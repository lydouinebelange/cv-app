import { createFileRoute } from '@tanstack/react-router'
import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Select, SelectItem } from "@/components/ui/select";
import { useCVStore } from "../../store/cv_store.js";


export const Route = createFileRoute('/_auth/competences')({
  component: RouteComponent,
})

export default function Competences() {
  // Récupère les données et setter depuis le store
   const competences = useCVStore((s) => s.competences);
   const setCompetences = useCVStore((s) => s.setCompetences);
 
 

  const addCompetence = () => {
    setCompetences([
      ...competences,
      { id: Date.now(), name: "", level: 0 },
    ]);
  };

  const updateCompetence = (id, key, value) => {
    setCompetences(
      competences.map((comp) =>
        comp.id === id ? { ...comp, [key]: value } : comp
      )
    );
  };

  const removeCompetence = (id) => {
    setCompetences(competences.filter((comp) => comp.id !== id));
  };

  const saveCompetences = () => {
    console.log("Compétences sauvegardées :", competences);
    alert("Compétences sauvegardées !");
  };

  return (
    <Card className="max-w-2xl mx-auto mt-6">
      <CardContent>
        <h2 className="text-xl font-bold mb-4">Mes Compétences</h2>
        
        {competences.map((comp) => (
          <div key={comp.id} className="mb-4">
            <div className="flex items-center gap-3 mb-1">
              <Input
                value={comp.name}
                onChange={(e) => updateCompetence(comp.id, "name", e.target.value)}
                placeholder="Nom de la compétence"
                className="flex-1"
              />
              <Select
                value={comp.level}
                onValueChange={(value) => updateCompetence(comp.id, "level", parseInt(value))}
              >
                <SelectItem value={0}>Débutant</SelectItem>
                <SelectItem value={25}>Intermédiaire</SelectItem>
                <SelectItem value={50}>Avancé</SelectItem>
                <SelectItem value={75}>Expert</SelectItem>
                <SelectItem value={100}>Maîtrise</SelectItem>
              </Select>
              <Button
                onClick={() => removeCompetence(comp.id)}
                className="bg-red-500 text-white hover:bg-red-600"
              >
                Supprimer
              </Button>
            </div>
            <Progress value={comp.level} />
          </div>
        ))}

        <div className="flex gap-3 mt-4">
          <Button
            onClick={addCompetence}
            className="bg-sky-700 text-white hover:bg-sky-700"
          >
            + Ajouter compétence
          </Button>
          <Button
            onClick={saveCompetences}
            className="bg-green-500 text-white hover:bg-green-600"
          >
            Sauvegarder
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
