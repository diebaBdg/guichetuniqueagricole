"use client"

import { useState } from "react"
import { Sprout } from "lucide-react"
import { LoginForm } from "../components/Auth/LoginForm"
import { RegisterForm } from "../components/Auth/RegisterForm"

export function AuthPage() {
  const [mode, setMode] = useState<"login" | "register">("login")
  const [showPassword, setShowPassword] = useState(false)

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 flex items-center justify-center p-4">
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-96 h-96 bg-green-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
      </div>

      <div className="relative w-full max-w-lg">
        {/* Header Section */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-green-600 to-emerald-600 rounded-2xl mb-6 shadow-lg">
            <Sprout className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-green-700 to-emerald-700 bg-clip-text text-transparent mb-2">
            Guichet Unique Agricole
          </h1>
          <p className="text-gray-600 text-lg">Plateforme Nationale pour l'Agriculture du Sénégal</p>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-3xl shadow-2xl p-8 backdrop-blur-sm">
          {/* Tab Navigation */}
          <div className="flex gap-3 mb-8">
            <button
              onClick={() => setMode("login")}
              className={`flex-1 py-3 px-4 rounded-xl font-semibold transition-all duration-200 ${
                mode === "login"
                  ? "bg-gradient-to-r from-green-600 to-emerald-600 text-white shadow-lg"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              Connexion
            </button>
            <button
              onClick={() => setMode("register")}
              className={`flex-1 py-3 px-4 rounded-xl font-semibold transition-all duration-200 ${
                mode === "register"
                  ? "bg-gradient-to-r from-green-600 to-emerald-600 text-white shadow-lg"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              Inscription
            </button>
          </div>

          {/* Form Content */}
          <div className="flex justify-center">{mode === "login" ? <LoginForm /> : <RegisterForm />}</div>
        </div>

        {/* Footer Info */}
        <p className="text-center text-gray-600 text-sm mt-6">
          Plateforme sécurisée • Données protégées • Service gratuit
        </p>
      </div>
    </div>
  )
}
