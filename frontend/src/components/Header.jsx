import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { useUserStore } from "../store/user_store";

export default function Header() {
  const [open, setOpen] = useState(false);
  const {isAuthenticated } = useUserStore();
  return (
    <header className="w-full bg-white shadow-md fixed top-0 left-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <span className="text-3xl font-bold text-sky-600 ">SmartCV</span>
        </div>

        <nav className="hidden md:flex space-x-6 relative">
          <div className="relative">
            <button
              onClick={() => setOpen(!open)}
              className="text-gray-600 hover:text-blue-600 text-xl flex items-center space-x-1">
              <span>Services</span>
              <svg
                className={`w-4 h-4 transform transition-transform ${
                  open ? "rotate-180" : ""
                }`}
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
                >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {open && (
              <div className="absolute top-full mt-2 w-48 bg-white border border-gray-200 rounded-md shadow-lg">
                <Link href="/create" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">
                 Génération de CV </Link>
                <Link href="/lettre" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">
                Lettre de motivation</Link>
              </div>
            )}
          </div>

          <Link href="/about" className="text-gray-600 hover:text-blue-600 text-xl"> A propos </Link>
          <Link href="/faq" className="text-gray-600 hover:text-blue-600 text-xl"> FAQ</Link>
        </nav>

        <div>
            
            {isAuthenticated 
            ? (
              <div>
                <Link href="/dashboard" className=" bg-sky-600 text-white px-4 text-xl font-bold py-2 rounded-lg hover:bg-sky-800 transition">
                  Tableau de bord
                </Link>
              </div>
            ) 
            : (
                <Link href="/login" className=" bg-sky-600 text-white px-4 text-xl font-bold py-2 rounded-lg hover:bg-sky-800 transition">
                  Connexion
                </Link>
              )
            }
          
        </div>
      </div>
    </header>
  );
}
