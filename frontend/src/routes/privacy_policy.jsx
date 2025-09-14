import { createFileRoute } from "@tanstack/react-router"
import { Shield, Lock, User, FileText, Mail, RefreshCcw } from "lucide-react"
import MainLayout from "../layouts/MainLayout"

export const Route = createFileRoute("/privacy_policy")({
  component: PrivacyPolicy,
})

function PrivacyPolicy() {
  return (
    <MainLayout>
      {/* Hero Section */}
      <div className="min-h-screen bg-gray-100 ">
        <div className="max-w-5xl mx-auto px-6 py-20 text-center">
          <h1 className="text-5xl font-extrabold text-sky-700 drop-shadow-sm">
            Politique de Confidentialité
          </h1>
          <p className="mt-4 text-black-600 text-lg max-w-2xl mx-auto">
            Nous protégeons vos données avec le plus haut niveau de sécurité et de transparence.
          </p>
          <p className="mt-2 text-sm text-black-500">
            Dernière mise à jour : 12 Septembre 2025
          </p>
        </div>

        {/* Sections en cartes */}
        <div className="max-w-5xl mx-auto px-6 grid md:grid-cols-2 gap-8 pb-20">
          {/* Card 1 */}
          <div className="bg-sky-100 rounded-2xl shadow-lg p-8 hover:shadow-xl transition">
            <div className="flex items-center mb-4">
              <User className="w-7 h-7 text-sky-600 mr-3" />
              <h2 className="text-xl font-semibold text-sky-700">
                Collecte des informations
              </h2>
            </div>
            <p className="text-black-600 leading-relaxed">
              Nous collectons uniquement les informations nécessaires à la création et à la
              gestion de votre compte (nom, email, informations de profil).
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-sky-100 rounded-2xl shadow-lg p-8 hover:shadow-xl transition">
            <div className="flex items-center mb-4">
              <FileText className="w-7 h-7 text-sky-600 mr-3" />
              <h2 className="text-xl font-semibold text-sky-700">
                Utilisation des données
              </h2>
            </div>
            <p className="text-black-600 leading-relaxed">
              Vos données sont utilisées uniquement pour améliorer nos services, personnaliser
              votre expérience et assurer un bon fonctionnement de la plateforme.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-sky-100 rounded-2xl shadow-lg p-8 hover:shadow-xl transition">
            <div className="flex items-center mb-4">
              <Lock className="w-7 h-7 text-sky-600 mr-3" />
              <h2 className="text-xl font-semibold text-sky-700">
                Sécurité et protection
              </h2>
            </div>
            <p className="text-black-600 leading-relaxed">
              Nous appliquons des mesures de sécurité avancées pour protéger vos données contre
              tout accès non autorisé, perte ou divulgation.
            </p>
          </div>

          {/* Card 4 */}
          <div className="bg-sky-100 rounded-2xl shadow-lg p-8 hover:shadow-xl transition">
            <div className="flex items-center mb-4">
              <Shield className="w-7 h-7 text-sky-600 mr-3" />
              <h2 className="text-xl font-semibold text-sky-700">
                Partage des informations
              </h2>
            </div>
            <p className="text-black-600 leading-relaxed">
              Certaines données peuvent être partagées uniquement avec des prestataires de
              confiance dans le cadre du fonctionnement du service. Jamais vendues.
            </p>
          </div>

          {/* Card 5 */}
          <div className="bg-sky-100 rounded-2xl shadow-lg p-8 hover:shadow-xl transition">
            <div className="flex items-center mb-4">
              <RefreshCcw className="w-7 h-7 text-sky-600 mr-3" />
              <h2 className="text-xl font-semibold text-sky-700">Vos droits</h2>
            </div>
            <p className="text-black-600 leading-relaxed">
              Vous disposez du droit d’accéder, rectifier ou supprimer vos données, et de demander
              leur portabilité à tout moment.
            </p>
          </div>
        </div>

        {/* Contact Section */}
        <div className="bg-white shadow-inner py-12">
          <div className="max-w-3xl mx-auto text-center px-6">
            <h2 className="text-2xl font-bold text-sky-700 mb-4">Contact</h2>
            <p className="text-black-600 mb-6">
              Pour toute question relative à la confidentialité, écrivez-nous à :
            </p>
            <a
              href="mailto:support@cvapp.com"
              className="inline-flex items-center px-6 py-3 rounded-xl bg-sky-600 text-white font-semibold hover:bg-sky-700 transition"
            >
              <Mail className="w-5 h-5 mr-2" />
              support@cvapp.com
            </a>
          </div>
        </div>
      </div>
    </MainLayout>
  )
}

export default PrivacyPolicy
