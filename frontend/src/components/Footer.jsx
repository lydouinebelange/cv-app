import { Link } from '@tanstack/react-router'
import { useState } from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-10 mt-12  w-full">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        
        <div>
          <h2 className="text-white text-2xl font-bold mb-4">SmartCV</h2>
          <p className="text-white-400">
            Génère ton CV facilement, choisis un template et démarque-toi sur le marché de l'emploi.
          </p>
        </div>

        
        <div>
          <h3 className="text-white text-lg font-semibold mb-4 px-4">Navigation</h3>
          <ul className="space-y-2">
            <Link  href='/' className="hover:text-white"><li>Acceuil</li></Link>
            <li><a href="/dash  board" className="hover:text-white">Services</a></li>
            <Link href='/contact'  className="hover:text-white">
            <li>Contact</li></Link>
          </ul>
        </div>

       
        {/* <div>
          <h3 className="text-white text-lg font-semibold mb-4">Ressources</h3>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-white">Modèles de CV</a></li>
            <li><a href="#" className="hover:text-white">Conseils CV</a></li>
            <li><a href="#" className="hover:text-white">Modèles de lettres de motivation</a></li>
             <li><a href="#" className="hover:text-white">Conseils lettre de motivation</a></li>
            
          </ul>
        </div> */}
     <div>
          <h3 className="text-white text-lg font-semibold mb-4">Service client</h3>
          <ul className="space-y-2">
            <li><Link href="/faq" className="hover:text-white">FAQ</Link></li>
            <li><Link href="/about" className="hover:text-white">A propos</Link></li>
            <li><Link href="/tems_of_use" className="hover:text-white">Condition d'utilisation</Link></li>
            <li><Link href="/privacy_policy" className="hover:text-white">Politique de confidentialité</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="text-white text-lg font-semibold mb-4">Suivez-nous</h3>
          <div className="flex space-x-4">
            <a href="#" ><i className="fab fa-facebook text-xl  rounded-2xl"></i> </a>
           <a href="#"><i className="fab fa-twitter text-xl text-[#1DA1F2] hover:text-white"></i></a>
            <a href="#"><i className="fab fa-linkedin text-xl"></i></a>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-700 mt-10 pt-6 text-center text-gray-400 text-sm">
        © {new Date().getFullYear()} SmartCV — Tous droits réservés.
      </div>
    </footer>
  );
};

export default Footer;
