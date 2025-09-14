import { createFileRoute } from '@tanstack/react-router'
import { Link } from '@tanstack/react-router'
import MainLayout from '../layouts/MainLayout';
// import MainLayout from '../layout/MainLayout.jsx'



export const Route = createFileRoute('/')({
  component: App,
})

function App() {
  return (
    <MainLayout>
      <div className="min-h-screen flex flex-col bg-gradient-to-br from-blue-50 to-indigo-100">


  
  <main className="flex-1 flex flex-col lg:flex-row items-center justify-center text-center lg:text-left px-6 lg:px-16 py-12">
   
    <div className="flex-1">
      <h2 className="text-4xl lg:text-5xl font-extrabold text-gray-800 mb-4 leading-tight">
        Construis ton CV en ligne en quelques clics ✨
      </h2>
      <p className="text-lg text-gray-600 mb-6 max-w-xl">
        SmartCV t'aide à créer un CV professionnel et unique en quelques minutes.  
        Choisis un template moderne et démarque-toi auprès des recruteurs !
      </p>
      <div className="space-x-4">
        <Link to="/login" className="px-6 py-3 bg-sky-600 text-white rounded-xl shadow-md hover:bg-sky-800 transition font-bold text-2xl"> Créer mon CV</Link>
        
        </div>
    </div>

    
    <div className="flex-1 mt-8 lg:mt-14">
      <img
        src="/image/cv1.jpg"
        alt="Aperçu de CV"
        className="rounded-2xl shadow-lg border border-gray-200 w-120 h-130"
      />
    </div>
  </main>


  <section className="py-12 bg-white">
    <h3 className="text-3xl font-bold text-center text-gray-800 mb-10">Pourquoi choisir SmartCV ?</h3>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-8 max-w-6xl mx-auto">
      <div className="p-6 bg-gradient-to-br from-indigo-50 to-indigo-100 rounded-xl shadow-md text-center">
        <span className="text-4xl">⚡</span>
        <h4 className="text-xl font-semibold text-gray-800 mt-4">Rapide & Facile</h4>
        <p className="text-gray-600 mt-2">Crée ton CV en quelques clics seulement grâce à notre éditeur intuitif.</p>
      </div>
      <div className="p-6 bg-gradient-to-br from-indigo-50 to-indigo-100 rounded-xl shadow-md text-center">
        <span className="text-4xl">🎨</span>
        <h4 className="text-xl font-semibold text-gray-800 mt-4">Designs Modernes</h4>
        <p className="text-gray-600 mt-2">Choisis parmi une bibliothèque de modèles élégants et personnalisables.</p>
      </div>
      <div className="p-6 bg-gradient-to-br from-indigo-50 to-indigo-100 rounded-xl shadow-md text-center">
        <span className="text-4xl">📄</span>
        <h4 className="text-xl font-semibold text-gray-800 mt-4">CV Professionnel</h4>
        <p className="text-gray-600 mt-2">Obtiens un CV prêt à impressionner les recruteurs et booster ta carrière.</p>
      </div>
    </div>
  </section>

<section className="py-12 bg-gray-50">
  <h3 className="text-3xl font-bold text-center text-gray-800 mb-10">
    Découvre nos modèles de CV
  </h3>

  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 px-0 max-w-6xl mx-auto">
   
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:scale-105 transform transition duration-300">
      <img
        src="/image/cv1.jpg"
        alt="Modèle CV 1"
        className="w-full h-120 object-cover"
      />
      <div className="p-4 text-center">
        <h4 className="text-lg font-semibold text-gray-800">Modèle Classique</h4>
      </div>
    </div>

   
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:scale-105 transform transition duration-300">
      <img
        src="/image/cv2.jpg"
        alt="Modèle CV 2"
        className="w-full h-120 object-cover"
      />
      <div className="p-4 text-center">
        <h4 className="text-lg font-semibold text-gray-800">Modèle Moderne</h4>
      </div>
    </div>

    
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:scale-105 transform transition duration-300">
      <img
        src="/image/cv3.jpg"
        alt="Modèle CV 3"
        className="w-full h-120 object-cover"
      />
      <div className="p-4 text-center">
        <h4 className="text-lg font-semibold text-gray-800">Modèle Créatif</h4>
      </div>
    </div>

    
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:scale-105 transform transition duration-300">
      <img
        src="/image/cv8.jpg"
        alt="Modèle CV 4"
        className="w-full h-120 object-cover"
      />
      <div className="p-4 text-center">
        <h4 className="text-lg font-semibold text-gray-800">Modèle Élégant</h4>
      </div>
    </div>

   
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:scale-105 transform transition duration-300">
      <img
        src="/image/cv7.jpg"
        alt="Modèle CV 5"
        className="w-full h-120 object-cover"
      />
      <div className="p-4 text-center">
        <h4 className="text-lg font-semibold text-gray-800">Modèle Professionnel</h4>
      </div>
    </div>

   
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:scale-105 transform transition duration-300">
      <img
        src="/image/cv6.jpg"
        alt="Modèle CV 6"
        className="w-full h-120 object-cover"
      />
      <div className="p-4 text-center">
        <h4 className="text-lg font-semibold text-gray-800">Modèle Minimaliste</h4>
      </div>
    </div>
  </div>
</section>

  <div className="bg-blue-50 py-4 ">
    <h1 className="font-bold text-center text-4xl text-blue-950 ">Démarquez-vous de la concurrence</h1>
    <p className="text-xl font-normal text-center py-8 '"> Optez pour des cv et lettres de originales et professionnelles.</p>
    <div className="flex justify-center">
      <Link to="/login" className=" px-6 py-3 bg-sky-600 text-white rounded-xl text-center shadow-md   hover:bg-sky-800 transition font-bold text-2xl">
      commencez ici </Link>
       
    </div>
   
  </div>






</div>
    </MainLayout>
  );
};