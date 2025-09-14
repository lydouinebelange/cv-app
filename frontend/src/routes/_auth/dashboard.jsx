import { createFileRoute, useNavigate, Link } from '@tanstack/react-router'
import { useState } from 'react'
import { FileUser, Mail, LibraryBig, CreditCard, UserCog, Plus, LogOut } from 'lucide-react'
import { useUserStore } from '../../store/user_store'

export const Route = createFileRoute('/_auth/dashboard')({
  component: RouteComponent,
})

function RouteComponent() {
  const navigate = useNavigate()
  const [activeMenu, setActiveMenu] = useState("cv")
  const {logOut} = useUserStore()

  return (
    <div className="flex h-screen w-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-72 bg-zinc-900 text-white flex flex-col p-6 shadow-xl">
        <h1 className="text-2xl font-bold mb-8">Mon Dashboard</h1>
        <nav className="flex flex-col gap-4">
          <button
            className="px-4 py-2 rounded text-left inline-flex gap-3 items-center border border-zinc-500 hover:bg-zinc-600 transition"
          >
            <Plus /> Nouveau
          </button>

          <button
            onClick={() => setActiveMenu("cv")}
            className={`px-4 py-2 rounded-lg text-left inline-flex gap-3 items-center transition ${
              activeMenu === "cv" ? "bg-zinc-500" : "hover:bg-zinc-600"
            }`}
          >
            <FileUser /> Mes CV
          </button>

          <button
            onClick={() => setActiveMenu("lettres")}
            className={`px-4 py-2 rounded-lg text-left inline-flex gap-3 items-center transition ${
              activeMenu === "lettres" ? "bg-zinc-500" : "hover:bg-zinc-600"
            }`}
          >
            <Mail /> Lettres de motivation
          </button>

          <button
            onClick={() => setActiveMenu("templates")}
            className={`px-4 py-2 rounded-lg text-left inline-flex gap-3 items-center transition ${
              activeMenu === "templates" ? "bg-zinc-500" : "hover:bg-zinc-600"
            }`}
          >
            <LibraryBig /> Templates
          </button>

          <button
            onClick={() => setActiveMenu("paiement")}
            className={`px-4 py-2 rounded-lg text-left inline-flex gap-3 items-center transition ${
              activeMenu === "paiement" ? "bg-zinc-500" : "hover:bg-zinc-600"
            }`}
          >
            <CreditCard /> Paiement
          </button>

          <button
            onClick={() => setActiveMenu("profil")}
            className={`px-4 py-2 rounded-lg text-left inline-flex gap-3 items-center transition ${
              activeMenu === "profil" ? "bg-zinc-500" : "hover:bg-zinc-600"
            }`}
          >
            <UserCog /> Profil
          </button>

          <button 
          onClick={logOut}
          
          className={`px-4 py-2 rounded-lg text-left inline-flex gap-3 items-center transition ${
              activeMenu === "profil" ? "bg-zinc-500" : "hover:bg-zinc-600"
            }`} >
            <LogOut />      Deconnexion
          </button>

        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-10 overflow-y-auto">
        {activeMenu === "cv" && (
          <div>
            <h2 className="text-3xl font-bold mb-4">📄 Mes CV</h2>

            
             <Link 
               href="/create"
               className="px-6 py-3 bg-zinc-600 text-white rounded-xl shadow-md hover:bg-sky-700 transition inline-block"
             >
              ➕ Créer un nouveau CV
             </Link>
            
          </div>
        )}

        {activeMenu === "lettres" && (
          <div>
            <h2 className="text-3xl font-bold mb-4">✉️ Lettres de motivation</h2>
            <p className="text-gray-700">Ici tu retrouveras toutes tes lettres enregistrées.</p>
          </div>
        )}

        {activeMenu === "templates" && (
          <div>
            <h2 className="text-3xl font-bold mb-4">🎨 Templates</h2>
            <p className="text-gray-700">Choisis un modèle de CV pour commencer.</p>
          </div>
        )}

        {activeMenu === "paiement" && (
          <div>
            <h2 className="text-3xl font-bold mb-4">💳 Paiement</h2>
            <p className="text-gray-700">Passe en mode Premium pour débloquer tous les templates.</p>
          </div>
        )}

        {activeMenu === "profil" && (
          <div>
            <h2 className="text-3xl font-bold mb-4">👤 Mon Profil</h2>
            <p className="text-gray-700">Gère tes infos personnelles et préférences.</p>
          </div>
        )}
      </main>
    </div>
  )
}
