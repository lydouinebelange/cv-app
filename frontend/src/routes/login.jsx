import { createFileRoute, useNavigate, Link, redirect } from '@tanstack/react-router'
import { useState, useEffect } from 'react'
import { BASE_URL } from '../utils/constants';
import MainLayout from '../layouts/MainLayout';
import { useUserStore } from '../store/user_store';


export const Route = createFileRoute('/login')({
  beforeLoad: ({context}) => {
    if(context.auth){
      throw new redirect({to: '/dashboard'})
    }
  },
  component: Login,
})


export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate()

  const { setUsers } = useUserStore()


  // Fonction qui gère la soumission
  const handleSubmit = async (e) => {
  e.preventDefault()
  try {
    const response = await fetch(BASE_URL + '/user', {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    })

    if (!response.ok) throw new Error("Erreur réseau")

    const data = await response.json()
    console.log(data) // Vérifie bien success: true

    if (data) {
      // stocker user si besoin
      localStorage.setItem("user", JSON.stringify(data.user))
      // Redirection
      navigate({ to: "/dashboard", replace: true })
    } else {
      alert(data.message)
    }
  } catch (err) {
    console.error(err)
    alert("Impossible de se connecter")
  }
}

useEffect(() => {
    /* global google */
    google.accounts.id.initialize({
      client_id: "820681651342-qsbfrm6mvcenf5o1ns5kn0jq8hgnjeii.apps.googleusercontent.com",
      callback: handleCredentialResponse
    });

    google.accounts.id.renderButton(
      document.getElementById("googleBtn"),
      { theme: "outline", size: "large" }
    );

    google.accounts.id.prompt(); // affiche le "One Tap"
  }, []);

  function handleCredentialResponse(response) {
    
    // Tu peux décoder le JWT pour avoir l'email, name, picture...
    const userInfo = JSON.parse(atob(response.credential.split(".")[1]));
    setUsers({...userInfo, token: response.credential})
    console.log(userInfo);
    navigate({ to: "/dashboard", replace: true })
    
  }


  return (
    <MainLayout>
      <div className="flex min-h-screen items-center justify-center bg-indigo-100">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md">
        <h2 className="text-3xl font-bold text-gray-800 text-center mb-6">
          Bienvenue 
        </h2>
        <p className="text-gray-500 text-center mb-6">
          Connecte-toi pour créer ton CV en ligne
        </p>


       

        <div id="googleBtn"></div>


       
      </div>
    </div>
    
    </MainLayout>
    
  );
}
