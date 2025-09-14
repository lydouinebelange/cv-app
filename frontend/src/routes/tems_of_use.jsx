import { createFileRoute } from "@tanstack/react-router"
import MainLayout from "../layouts/MainLayout"
import { ShieldCheck, UserCheck, Lock, FileText, AlertTriangle, RefreshCcw, Mail } from "lucide-react"

export const Route = createFileRoute("/tems_of_use")({
  component: TermsOfUse,
})

function TermsOfUse() {
  const sections = [
    {
      icon: ShieldCheck,
      title: "1. Acceptation des conditions",
      text: "En utilisant nos services, vous acceptez pleinement les présentes conditions. Si vous n’êtes pas d’accord, merci de ne pas utiliser le site.",
    },
    {
      icon: UserCheck,
      title: "2. Utilisation des services",
      text: "Vous vous engagez à utiliser nos services de manière responsable et légale. Toute tentative de fraude, piratage ou abus entraînera une suspension immédiate.",
    },
    {
      icon: Lock,
      title: "3. Comptes et sécurité",
      text: "Vous êtes responsable de la confidentialité de vos identifiants et des actions effectuées sur votre compte.",
    },
    {
      icon: FileText,
      title: "4. Propriété intellectuelle",
      text: "Tout le contenu du site (textes, images, logos, designs) est protégé par le droit d’auteur et ne peut être utilisé sans autorisation.",
    },
    {
      icon: AlertTriangle,
      title: "5. Limitation de responsabilité",
      text: "Nous faisons de notre mieux pour garantir la qualité du service, mais ne pouvons être tenus responsables d’éventuelles interruptions ou pertes de données.",
    },
    {
      icon: RefreshCcw,
      title: "6. Modifications des conditions",
      text: "Les conditions peuvent être modifiées à tout moment. La date de mise à jour sera indiquée en haut de cette page.",
    },
  ]

  return (
    <MainLayout>
      <div className="bg-gray-100  min-h-screen py-20 px-6">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="text-center mb-14">
            <h1 className="text-5xl font-extrabold text-sky-700 mb-4">
              Conditions d’utilisation
            </h1>
            <p className="text-gray-600 text-lg">
              Dernière mise à jour : <span className="font-semibold">12 Septembre 2025</span>
            </p>
          </div>

          {/* Sections */}
          <div className="grid gap-10">
            {sections.map((item, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl shadow-lg border hover:shadow-xl transition-all"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-sky-100 rounded-xl">
                    <item.icon className="w-7 h-7 text-sky-600" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-gray-800 mb-2">{item.title}</h2>
                    <p className="text-gray-600 leading-relaxed">{item.text}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Contact Section */}
          <div className="mt-16 bg-white rounded-2xl shadow-lg border p-10 text-center">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">7. Contact</h2>
            <p className="text-gray-600 mb-6">
              Pour toute question concernant ces conditions, contactez-nous :
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-6">
              <div className="flex items-center gap-2 text-gray-700">
                <Mail className="w-5 h-5 text-sky-600" />
                support@votreapp.com
              </div>
              <div className="flex items-center gap-2 text-gray-700">
                📍 Douala, Cameroun
              </div>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  )
}

export default TermsOfUse
