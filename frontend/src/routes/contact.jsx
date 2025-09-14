import { createFileRoute } from '@tanstack/react-router'
import React, { useState } from "react";
import MainLayout from "../layouts/MainLayout";
import { MapPin, Mail, Phone } from "lucide-react"; // icônes modernes

export const Route = createFileRoute('/contact')({
  component: ContactPage,
})

function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = e => {
    e.preventDefault();
    alert("Message envoyé ✅ Merci !");
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <MainLayout>
      <div className="min-h-screen flex items-center justify-center bg-gray-100 px-6 py-16">
        <div className="w-full max-w-5xl bg-white rounded-2xl shadow-xl border border-gray-100 p-10">
          {/* Header */}
          <h1 className="text-4xl font-bold text-center text-sky-900 mb-2">Contactez-nous</h1>
          <p className="text-center text-gray-500 mb-12">
            Une question, une idée ou besoin d’aide ? Envoyez-nous un message et notre équipe vous répondra rapidement.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* Infos contact avec style sky */}
            <div className="space-y-6">
              <div className="flex items-center gap-4 p-5 rounded-xl bg-sky-100 border border-sky-200">
                <div className="p-3 bg-sky-200 text-sky-800 rounded-lg">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-sky-900">Adresse</h2>
                  <p className="text-gray-600">Douala, Cameroun</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-5 rounded-xl bg-sky-100 border border-sky-200">
                <div className="p-3 bg-sky-200 text-sky-800 rounded-lg">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-sky-900">Email</h2>
                  <p className="text-gray-600">support@moncv.com</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-5 rounded-xl bg-sky-100 border border-sky-200">
                <div className="p-3 bg-sky-200 text-sky-800 rounded-lg">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-sky-900">Téléphone</h2>
                  <p className="text-gray-600">+237 699 00 00 00</p>
                </div>
              </div>
            </div>

            {/* Formulaire */}
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Nom</label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  className="w-full p-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-400"
                  placeholder="Votre nom"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  className="w-full p-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-400"
                  placeholder="Votre email"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Sujet</label>
                <input
                  type="text"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  className="w-full p-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-400"
                  placeholder="Sujet de votre message"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows={5}
                  className="w-full p-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-400"
                  placeholder="Votre message..."
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-sky-600 text-white font-semibold rounded-lg hover:bg-sky-700 transition shadow-md"
              >
                Envoyer 
              </button>
            </form>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}

export default ContactPage;
