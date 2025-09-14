import { createFileRoute } from "@tanstack/react-router"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { 
  ChevronDown, 
  ChevronUp, 
  Search, 
  Mail, 
  Lock, 
  Wallet, 
  Edit, 
  Globe, 
  Palette, 
  Sparkles, 
  FileText 
} from "lucide-react"
import MainLayout from "../layouts/MainLayout"

export const Route = createFileRoute("/faq")({
  component: FAQ,
})

export default function FAQ() {
  const faqData = [
    {
      q: (
        <div className="flex items-center gap-2">
          <FileText className="w-5 h-5 text-sky-600" />
          Comment créer un CV ?
        </div>
      ),
      a: (
        <div>
          Pour créer ton CV :
          <ul className="list-disc pl-6 mt-2 space-y-1">
            <li>Clique sur <strong>« Créer un CV »</strong></li>
            <li>Choisis un <strong>modèle adapté</strong></li>
            <li>Ajoute tes <strong>informations personnelles</strong>, expériences et formations</li>
            <li>Télécharge ton CV en <strong>PDF</strong></li>
          </ul>
        </div>
      ),
    },
    {
      q: "Puis-je télécharger mon CV ?",
      a: "Oui, tu peux télécharger ton CV en PDF gratuitement autant de fois que tu veux.",
    },
    {
      q: (
        <div className="flex items-center gap-2">
          <Wallet className="w-5 h-5 text-sky-600" />
          Est-ce vraiment gratuit ?
        </div>
      ),
      a: (
        <div>
          Oui, la version de base est gratuite.  
          Tu peux aussi accéder à des <strong>modèles premium</strong> si tu veux un design plus poussé.
        </div>
      ),
    },
    {
      q: (
        <div className="flex items-center gap-2">
          <Lock className="w-5 h-5 text-sky-600" />
          Mes données sont-elles sécurisées ?
        </div>
      ),
      a: "Oui, toutes tes données sont chiffrées et jamais partagées avec des tiers.",
    },
    {
      q: (
        <div className="flex items-center gap-2">
          <Edit className="w-5 h-5 text-sky-600" />
          Puis-je modifier mon CV après l’avoir créé ?
        </div>
      ),
      a: "Oui, tu peux mettre à jour ton CV ou changer de modèle à tout moment.",
    },
    {
      q: (
        <div className="flex items-center gap-2">
          <Globe className="w-5 h-5 text-sky-600" />
          Quels navigateurs sont compatibles ?
        </div>
      ),
      a: (
        <div>
          Notre plateforme fonctionne sur :
          <ul className="list-disc pl-6 mt-2 space-y-1">
            <li><strong>Google Chrome</strong></li>
            <li><strong>Firefox</strong></li>
            <li><strong>Microsoft Edge</strong></li>
            <li><strong>Safari</strong> (version récente)</li>
          </ul>
        </div>
      ),
    },
    {
      q: (
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-sky-600" />
          Puis-je générer automatiquement des suggestions ?
        </div>
      ),
      a: "Oui, une IA intégrée peut t’aider à rédiger des descriptions et objectifs pros.",
    },
    {
      q: (
        <div className="flex items-center gap-2">
          <Mail className="w-5 h-5 text-sky-600" />
          Comment contacter le support ?
        </div>
      ),
      a: "Tu peux écrire via la section « Contact » ou envoyer un mail à support@cvapp.com",
    },
    {
      q: (
        <div className="flex items-center gap-2">
          <Palette className="w-5 h-5 text-sky-600" />
          Quels types de modèles proposez-vous ?
        </div>
      ),
      a: (
        <div>
          Nous proposons :
          <ul className="list-disc pl-6 mt-2 space-y-1">
            <li><strong>Classiques</strong> – sobres et pros</li>
            <li><strong>Modernes</strong> – épurés et tendance</li>
            <li><strong>Créatifs</strong> – parfaits pour l’artistique</li>
          </ul>
        </div>
      ),
    },
  ]

  const [search, setSearch] = useState("")
  const filteredFaq = faqData.filter(item =>
    (typeof item.q === "string" ? item.q : "").toLowerCase().includes(search.toLowerCase())
  )

  return (
    <MainLayout>
      <div className="min-h-screen bg-gradient-to-br bg-gray-100  py-16 px-6">
        <div className="max-w-4xl mx-auto p-6">
          <h1 className="text-5xl font-extrabold text-center text-sky-700 mb-4 drop-shadow-sm">
            Foire Aux Questions
          </h1>
          <p className="text-center text-gray-600 mb-10">
            Retrouve ici toutes les réponses aux questions fréquentes.
          </p>

          {/* Barre de recherche */}
          <div className="relative mb-8 max-w-md mx-auto">
            <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Rechercher une question..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-xl border border-gray-300 shadow-sm focus:ring-2 focus:ring-sky-500 outline-none"
            />
          </div>

          {/* Liste des questions */}
          <div className="space-y-4">
            <AnimatePresence>
              {filteredFaq.length > 0 ? (
                filteredFaq.map((item, index) => (
                  <Accordion key={index} title={item.q} content={item.a} />
                ))
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center text-gray-500"
                >
                  Aucune question trouvée.
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </MainLayout>
  )
}

function Accordion({ title, content }) {
  const [open, setOpen] = useState(false)

  return (
    <motion.div
      layout
      className="bg-white rounded-2xl shadow-md border hover:shadow-lg transition-all"
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex justify-between items-center px-6 py-4 font-semibold text-gray-700"
      >
        {title}
        {open ? (
          <ChevronUp className="w-5 h-5 text-sky-600" />
        ) : (
          <ChevronDown className="w-5 h-5 text-sky-600" />
        )}
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="px-6 pb-4 text-gray-600"
          >
            {content}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
