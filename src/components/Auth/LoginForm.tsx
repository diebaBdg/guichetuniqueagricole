"use client"

import type React from "react"

import { useState } from "react"
import { useAuth } from "../../contexts/AuthContext"
import { Eye, EyeOff, AlertCircle } from "lucide-react"

interface TestUser {
  role: string
  label: string
  description: string
  icon: string
}

const TEST_USERS: TestUser[] = [
  { role: "farmer", label: "Agriculteur", description: "Producteur", icon: "🌾" },
  { role: "supplier", label: "Fournisseur", description: "Équipements", icon: "🏭" },
  { role: "buyer", label: "Acheteur", description: "Commerçant", icon: "🛒" },
  { role: "transporter", label: "Transporteur", description: "Logistique", icon: "🚚" },
  { role: "government", label: "Gouvernement", description: "Analyse", icon: "📊" },
  { role: "admin", label: "Admin", description: "Gestion", icon: "⚙️" },
]

export function LoginForm() {
  const { signIn } = useAuth()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [showPassword, setShowPassword] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    try {
      await signIn(email, password)
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : "Erreur de connexion"
      setError(errorMessage)
    } finally {
      setLoading(false)
    }
  }

  const quickLogin = (role: string) => {
    setEmail(`${role}@test.com`)
    setPassword("test123")
  }

  return (
    <div className="space-y-6 w-full max-w-md">
      {/* Quick Login Section */}
      <div className="bg-gradient-to-br from-blue-50 to-cyan-50 border-2 border-blue-200 rounded-2xl p-5">
        <p className="text-sm font-bold text-blue-900 mb-3 flex items-center gap-2">
          <span className="text-lg">⚡</span> Connexion rapide de test
        </p>
        <div className="grid grid-cols-3 gap-2">
          {TEST_USERS.map((user) => (
            <button
              key={user.role}
              type="button"
              onClick={() => quickLogin(user.role)}
              className="group p-3 bg-white border-2 border-blue-200 text-blue-700 rounded-xl hover:border-blue-400 hover:bg-blue-50 transition-all duration-200 font-medium text-center"
              title={user.description}
            >
              <span className="text-xl mb-1 block">{user.icon}</span>
              <span className="text-xs">{user.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Email Input */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
            Adresse email
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="vous@exemple.com"
            required
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all duration-200"
          />
        </div>

        {/* Password Input */}
        <div>
          <label htmlFor="password" className="block text-sm font-semibold text-gray-700 mb-2">
            Mot de passe
          </label>
          <div className="relative">
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all duration-200 pr-12"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 transition-colors"
              aria-label="Afficher/Masquer le mot de passe"
            >
              {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border-2 border-red-200 text-red-800 p-4 rounded-xl flex gap-3 items-start">
            <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
            <span className="text-sm font-medium">{error}</span>
          </div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-gradient-to-r from-green-600 to-emerald-600 text-white py-3 rounded-xl font-semibold hover:from-green-700 hover:to-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-lg hover:shadow-xl"
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
              Connexion en cours...
            </span>
          ) : (
            "Se connecter"
          )}
        </button>
      </form>

      {/* Help Text */}
      <p className="text-xs text-gray-500 text-center">
        Vous n'avez pas de compte? Cliquez sur l'onglet <strong>Inscription</strong> pour en créer un.
      </p>
    </div>
  )
}
