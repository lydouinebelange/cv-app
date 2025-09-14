import { createFileRoute } from "@tanstack/react-router"
import { useState } from "react"
import { motion } from "framer-motion"
import MainLayout from "../layouts/MainLayout"
import {SquareCheckBig, Wrench, Lightbulb, Plane} from "lucide-react"

export const Route = createFileRoute("/about")({
  component: About,
})

export default function About() {
  return (
    <MainLayout>
      <div className="min-h-screen bg-gray-100 py-16 px-6">
        <div className="max-w-5xl mx-auto space-y-12 p-6">
          {/* HEADER */}
          <header className="text-center">
            <h1 className="text-4xl font-bold text-sky-700 mb-4">
              À propos de nous 
            </h1>
            <p className="text-gray-700 text-lg">
              Découvre notre mission, nos valeurs et comment nous aidons les utilisateurs
              à créer un CV professionnel facilement.
            </p>
          </header>

          {/* NOTRE HISTOIRE */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-xl shadow p-8"
          >
            <h2 className="text-2xl flex items-center gap-2 font-semibold text-sky-700 mb-4">
              Notre mission <Plane />
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Nous avons créé cette plateforme pour <strong>aider chacun à construire un CV
              professionnel</strong> en quelques minutes, accessible à tous, simple et efficace.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              Notre objectif est de <strong>démocratiser l’accès aux outils modernes</strong>
              afin de permettre à chaque candidat de mettre en valeur son potentiel,
              peu importe son expérience ou son domaine.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Grâce à notre interface intuitive, tu peux rapidement choisir un modèle,
              remplir tes informations et obtenir un CV prêt à partager avec des recruteurs
              ou à télécharger en PDF.
            </p>
          </motion.section>

          {/* VALEURS */}
          <section className="space-y-6">
            <h2 className="text-2xl flex gap-2 items-center font-semibold text-sky-700 mb-6 text-center">
              Nos valeurs <Lightbulb />
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              <ValueCard
                title="Clarté"
                desc="Nos outils sont simples, accessibles et intuitifs, même pour les débutants."
              />
              <ValueCard
                title="Sécurité"
                desc="Toutes tes données sont protégées et ne sont jamais partagées avec des tiers."
              />
              <ValueCard
                title="Innovation"
                desc="Nous intégrons des fonctionnalités modernes pour t’aider à créer un CV efficace rapidement."
              />
            </div>
          </section>

          {/* COMMENT ÇA MARCHE */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-xl shadow p-8"
          >
            <h2 className="text-2xl flex items-center gap-2 font-semibold text-sky-700 mb-4">
            Comment ça marche  <Wrench /> 
            </h2>
            <ol className="list-decimal list-inside space-y-2 text-gray-700">
              <li>Crée un compte ou connecte-toi si tu en as déjà un.</li>
              <li>Choisis un modèle de CV adapté à ton style et ton domaine.</li>
              <li>Remplis tes informations personnelles, expériences et formations.</li>
              <li>Visualise ton CV et fais les ajustements nécessaires.</li>
              <li>Télécharge ton CV en PDF et partage-le avec des recruteurs.</li>
            </ol>
          </motion.section>

          {/* POURQUOI NOUS CHOISIR */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-xl shadow p-8"
          >
            <h2 className="text-2xl flex items-center gap-2 font-semibold text-sky-700 mb-4">
              Pourquoi nous choisir <SquareCheckBig />
            </h2>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>Interface simple et rapide, même pour les débutants.</li>
              <li>Modèles de CV modernes et personnalisables.</li>
              <li>Fonctionnalité IA pour générer des phrases et descriptions automatiquement.</li>
              <li>Sécurité des données garantie, aucune partage non autorisé.</li>
              <li>Support disponible pour répondre à toutes tes questions.</li>
            </ul>
          </motion.section>
        </div>
      </div>
    </MainLayout>
  )
}

/* Carte valeurs simple */
function ValueCard({ title, desc }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="bg-white rounded-xl shadow p-6 text-center"
    >
      <h3 className="font-semibold text-gray-800 mb-2">{title}</h3>
      <p className="text-gray-700 text-sm">{desc}</p>
    </motion.div>
  )
}
