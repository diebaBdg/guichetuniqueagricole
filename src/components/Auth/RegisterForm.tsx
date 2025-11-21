"use client"

import type React from "react"

import { useState } from "react"
import { useAuth } from "../../contexts/AuthContext"
import type { UserRole } from "../../lib/supabase"
import { Check, X, AlertCircle, Eye, EyeOff } from "lucide-react"

const REGIONS = [
  "Dakar",
  "Thiès",
  "Saint-Louis",
  "Diourbel",
  "Louga",
  "Fatick",
  "Kaolack",
  "Kolda",
  "Matam",
  "Tambacounda",
  "Kédougou",
  "Sédhiou",
  "Ziguinchor",
  "Kaffrine",
]

interface PasswordStrength {
  score: number
  label: string
  color: string
}

export function RegisterForm() {
  const { signUp } = useAuth()
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
    role: "farmer" as UserRole,
    full_name: "",
    phone: "",
    region: "",
    organization_name: "",
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const calculatePasswordStrength = (pwd: string): PasswordStrength => {
    let score = 0
    if (pwd.length >= 8) score++
    if (/[a-z]/.test(pwd) && /[A-Z]/.test(pwd)) score++
    if (/\d/.test(pwd)) score++
    if (/[^a-zA-Z0-9]/.test(pwd)) score++

    const strengths: PasswordStrength[] = [
      { score: 0, label: "Très faible", color: "bg-red-500" },
      { score: 1, label: "Faible", color: "bg-orange-500" },
      { score: 2, label: "Moyen", color: "bg-yellow-500" },
      { score: 3, label: "Fort", color: "bg-lime-500" },
      { score: 4, label: "Très fort", color: "bg-green-500" },
    ]
    return strengths[score] || strengths[0]
  }

  const passwordStrength = calculatePasswordStrength(formData.password)
  const passwordsMatch = formData.password === formData.confirmPassword
  const passwordValid = formData.password.length >= 6

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (!passwordsMatch) {
      setError("Les mots de passe ne correspondent pas")
      return
    }

    if (!passwordValid) {
      setError("Le mot de passe doit contenir au moins 6 caractères")
      return
    }

    setLoading(true)

    try {
      await signUp(formData.email, formData.password, {
        role: formData.role,
        full_name: formData.full_name,
        phone: formData.phone,
        region: formData.region,
        organization_name: formData.organization_name,
      })
      setSuccess(true)
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : "Erreur lors de l'inscription"
      if (errorMessage.includes("already registered") || errorMessage.includes("User already registered")) {
        setError("Cet email est déjà utilisé")
      } else {
        setError(errorMessage)
      }
    } finally {
      setLoading(false)
    }
  }

  if (success) {
    return (
      <div className="w-full max-w-md text-center py-8">
        <div className="bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-200 text-green-800 p-6 rounded-2xl">
          <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <Check className="w-8 h-8 text-white" />
          </div>
          <p className="font-bold text-lg mb-2">Inscription réussie!</p>
          <p className="text-sm text-green-700">Vous pouvez maintenant vous connecter avec vos identifiants.</p>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 w-full max-w-md">
      {/* Role Selection */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">Type de compte</label>
        <select
          value={formData.role}
          onChange={(e) => setFormData({ ...formData, role: e.target.value as UserRole })}
          className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all"
        >
          <option value="farmer">Agriculteur</option>
          <option value="supplier">Fournisseur</option>
          <option value="buyer">Acheteur</option>
          <option value="transporter">Transporteur</option>
          <option value="government">Gouvernement</option>
        </select>
      </div>

      {/* Full Name */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">Nom complet</label>
        <input
          type="text"
          value={formData.full_name}
          onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
          placeholder="Jean Dupont"
          required
          className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 transition-all"
        />
      </div>

      {/* Email */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">Adresse email</label>
        <input
          type="email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          placeholder="vous@exemple.com"
          required
          className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 transition-all"
        />
      </div>

      {/* Phone */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">Téléphone</label>
        <input
          type="tel"
          value={formData.phone}
          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          placeholder="+221 XX XXX XX XX"
          required
          className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 transition-all"
        />
      </div>

      {/* Region */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">Région</label>
        <select
          value={formData.region}
          onChange={(e) => setFormData({ ...formData, region: e.target.value })}
          required
          className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 transition-all"
        >
          <option value="">Sélectionnez une région</option>
          {REGIONS.map((region) => (
            <option key={region} value={region}>
              {region}
            </option>
          ))}
        </select>
      </div>

      {/* Organization Name (conditional) */}
      {(formData.role === "supplier" || formData.role === "buyer" || formData.role === "transporter") && (
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Nom de l'organisation</label>
          <input
            type="text"
            value={formData.organization_name}
            onChange={(e) => setFormData({ ...formData, organization_name: e.target.value })}
            placeholder="Nom de votre entreprise"
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 transition-all"
          />
        </div>
      )}

      {/* Password */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">Mot de passe</label>
        <div className="relative mb-2">
          <input
            type={showPassword ? "text" : "password"}
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            placeholder="••••••••"
            required
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 transition-all pr-12"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
            aria-label="Afficher/Masquer le mot de passe"
          >
            {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
          </button>
        </div>
        {formData.password && (
          <div className="space-y-2">
            <div className="flex gap-1 h-1">
              {[...Array(4)].map((_, i) => (
                <div
                  key={i}
                  className={`flex-1 rounded-full transition-all ${
                    i < passwordStrength.score ? passwordStrength.color : "bg-gray-200"
                  }`}
                ></div>
              ))}
            </div>
            <p className={`text-xs font-medium ${passwordStrength.color.replace("bg-", "text-")}`}>
              Force: {passwordStrength.label}
            </p>
          </div>
        )}
      </div>

      {/* Confirm Password */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">Confirmer le mot de passe</label>
        <div className="relative">
          <input
            type={showConfirmPassword ? "text" : "password"}
            value={formData.confirmPassword}
            onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
            placeholder="••••••••"
            required
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 transition-all pr-12"
          />
          <button
            type="button"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
            aria-label="Afficher/Masquer le mot de passe"
          >
            {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
          </button>
        </div>
        {formData.confirmPassword && (
          <div className="mt-2 flex items-center gap-2">
            {passwordsMatch ? (
              <>
                <Check className="w-4 h-4 text-green-500" />
                <span className="text-xs text-green-600">Les mots de passe correspondent</span>
              </>
            ) : (
              <>
                <X className="w-4 h-4 text-red-500" />
                <span className="text-xs text-red-600">Les mots de passe ne correspondent pas</span>
              </>
            )}
          </div>
        )}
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
            Inscription en cours...
          </span>
        ) : (
          "S'inscrire"
        )}
      </button>
    </form>
  )
}
