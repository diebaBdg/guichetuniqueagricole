"use client"

import { Mail, Phone, MapPin, Camera, Edit2, Award, TrendingUp } from "lucide-react"
import { useState } from "react"

interface UserProfilePageProps {
  onNavigate: (page: string) => void
}

export function UserProfilePage({ onNavigate }: UserProfilePageProps) {
  const [isEditing, setIsEditing] = useState(false)

  const user = {
    name: "Ahmed Diallo",
    role: "Fournisseur",
    region: "Thiès",
    organization: "Supplies Awa SARL",
    email: "ahmed@suppliesawa.sn",
    phone: "+221 77 000 0002",
    rating: 4.9,
    reviews: 47,
    sales: 1250,
    joinDate: "2023-06-15",
    verified: true,
    photo: "👨",
    bio: "Fournisseur de semences de qualité certifiées depuis 2020",
    specialties: ["Semences", "Intrants agricoles", "Fourniture d'équipement"],
  }

  const stats = [
    { label: "Ventes complétées", value: user.sales, icon: TrendingUp, color: "green" },
    { label: "Note moyenne", value: user.rating, icon: Award, color: "yellow" },
    { label: "Avis clients", value: user.reviews, icon: "star", color: "blue" },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <button onClick={() => onNavigate("homepage")} className="mb-6 text-green-600 hover:text-green-700 font-medium">
          ← Retour
        </button>

        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="h-32 bg-gradient-to-r from-green-600 to-emerald-600"></div>

          <div className="px-8 pb-8">
            <div className="flex flex-col md:flex-row items-start md:items-end gap-6 -mt-16 mb-8">
              <div className="relative">
                <div className="w-40 h-40 rounded-xl bg-gray-100 border-4 border-white text-6xl flex items-center justify-center shadow-lg">
                  {user.photo}
                </div>
                <button className="absolute bottom-2 right-2 p-2 bg-green-600 text-white rounded-full hover:bg-green-700 transition-colors">
                  <Camera className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900">{user.name}</h1>
                    <p className="text-gray-600">{user.organization}</p>
                    {user.verified && (
                      <span className="inline-block mt-2 px-3 py-1 bg-green-100 text-green-700 text-sm font-medium rounded">
                        ✓ Vérifié
                      </span>
                    )}
                  </div>
                  <button
                    onClick={() => setIsEditing(!isEditing)}
                    className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <Edit2 className="w-4 h-4" />
                    Modifier
                  </button>
                </div>

                <p className="text-gray-600 mb-4">{user.bio}</p>

                <div className="flex flex-wrap gap-2">
                  {user.specialties.map((spec) => (
                    <span key={spec} className="px-3 py-1 bg-blue-50 text-blue-700 text-sm rounded-full">
                      {spec}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 pb-8 border-b border-gray-200">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="text-gray-600 text-sm mb-2">{stat.label}</p>
                  <p className="text-3xl font-bold text-gray-900">
                    {typeof stat.value === "number"
                      ? stat.value > 10
                        ? stat.value
                        : stat.value.toFixed(1)
                      : stat.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h2 className="text-lg font-bold text-gray-900 mb-4">Informations de contact</h2>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-gray-400" />
                    <p className="text-gray-700">{user.email}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-gray-400" />
                    <p className="text-gray-700">{user.phone}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="w-5 h-5 text-gray-400" />
                    <p className="text-gray-700">{user.region}</p>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-lg font-bold text-gray-900 mb-4">À propos</h2>
                <div className="space-y-3 text-gray-700">
                  <p>
                    Rôle: <strong>{user.role}</strong>
                  </p>
                  <p>
                    Membre depuis: <strong>{new Date(user.joinDate).toLocaleDateString("fr-FR")}</strong>
                  </p>
                  <p>
                    Statut: <strong className="text-green-600">Actif</strong>
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-8 border-t border-gray-200">
              <div className="flex gap-3">
                <button className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600 text-white py-3 rounded-lg hover:shadow-lg transition-all font-medium">
                  Contacter
                </button>
                <button className="flex-1 border border-gray-300 text-gray-700 py-3 rounded-lg hover:bg-gray-50 transition-colors font-medium">
                  Signaler
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
