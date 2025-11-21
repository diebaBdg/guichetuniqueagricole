"use client"

import { useAuth } from "../contexts/AuthContext"
import { ShoppingCart, Package, TrendingUp, BarChart3, Users, Zap, ArrowRight } from "lucide-react"

interface HomePageProps {
  onNavigate: (page: string) => void
}

export function HomePage({ onNavigate }: HomePageProps) {
  const { profile } = useAuth()

  if (!profile) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="text-center">
          <p className="text-gray-600">Chargement du profil...</p>
        </div>
      </div>
    )
  }

  const getQuickActions = () => {
    const baseActions = [
      {
        id: "marketplace",
        label: "Marketplace",
        description: "Découvrez les produits",
        icon: ShoppingCart,
        bg: "from-blue-500 to-blue-600",
      },
    ]

    if (profile?.role === "farmer") {
      return [
        ...baseActions,
        {
          id: "my-products",
          label: "Vendre",
          description: "Publiez vos produits",
          icon: Package,
          bg: "from-green-500 to-green-600",
        },
        {
          id: "rfq",
          label: "Demandes",
          description: "Répondez aux RFQ",
          icon: TrendingUp,
          bg: "from-orange-500 to-orange-600",
        },
        {
          id: "wallet",
          label: "Finances",
          description: "Gérez vos fonds",
          icon: Users,
          bg: "from-purple-500 to-purple-600",
        },
      ]
    }

    if (profile?.role === "supplier") {
      return [
        ...baseActions,
        {
          id: "my-listings",
          label: "Mes annonces",
          description: "Gérez votre stock",
          icon: Package,
          bg: "from-green-500 to-green-600",
        },
        {
          id: "rfq",
          label: "Appels d'offres",
          description: "Opportunités",
          icon: TrendingUp,
          bg: "from-orange-500 to-orange-600",
        },
        {
          id: "wallet",
          label: "Portefeuille",
          description: "Transactions",
          icon: Users,
          bg: "from-purple-500 to-purple-600",
        },
      ]
    }

    if (profile?.role === "government" || profile?.role === "admin") {
      return [
        {
          id: "dashboard",
          label: "Tableau de Bord",
          description: "Vue d'ensemble",
          icon: BarChart3,
          bg: "from-indigo-500 to-indigo-600",
        },
        {
          id: "stocks",
          label: "Stocks",
          description: "Production par région",
          icon: Package,
          bg: "from-green-500 to-green-600",
        },
        {
          id: "prices",
          label: "Marchés",
          description: "Surveillance des prix",
          icon: TrendingUp,
          bg: "from-orange-500 to-orange-600",
        },
        {
          id: "alerts",
          label: "Alertes",
          description: "Notifications critiques",
          icon: Zap,
          bg: "from-red-500 to-red-600",
        },
      ]
    }

    return baseActions
  }

  const actions = getQuickActions()

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Bienvenue, {profile?.full_name}</h1>
          <p className="text-lg text-gray-600">
            {profile?.region && `Région: ${profile.region}`}
            {profile?.organization_name && ` • ${profile.organization_name}`}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {actions.map((action) => {
            const Icon = action.icon
            return (
              <button
                key={action.id}
                onClick={() => onNavigate(action.id)}
                className={`bg-gradient-to-br ${action.bg} rounded-2xl p-6 text-white shadow-lg hover:shadow-2xl transition-all hover:scale-105 group text-left`}
              >
                <div className="flex items-start justify-between mb-4">
                  <Icon className="w-8 h-8" />
                  <ArrowRight className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <h3 className="text-lg font-semibold mb-1">{action.label}</h3>
                <p className="text-white text-opacity-90 text-sm">{action.description}</p>
              </button>
            )
          })}
        </div>

        <div className="bg-gradient-to-r from-green-600 to-emerald-600 rounded-2xl p-8 text-white mb-8 shadow-lg">
          <h2 className="text-2xl font-bold mb-4">À propos du Guichet Unique Agricole</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <div className="text-3xl mb-2">🌾</div>
              <h3 className="font-semibold mb-2">Marketplace</h3>
              <p className="text-green-50 text-sm">Achat et vente de matériel, semences et production</p>
            </div>
            <div>
              <div className="text-3xl mb-2">🤝</div>
              <h3 className="font-semibold mb-2">Mise en relation</h3>
              <p className="text-green-50 text-sm">Connectez tous les acteurs de la chaîne agricole</p>
            </div>
            <div>
              <div className="text-3xl mb-2">📊</div>
              <h3 className="font-semibold mb-2">Données nationales</h3>
              <p className="text-green-50 text-sm">Suivi des stocks et aide à la décision</p>
            </div>
          </div>
        </div>

        {(profile?.role === "government" || profile?.role === "admin") && (
          <div className="bg-blue-50 border-l-4 border-blue-600 rounded-xl p-6">
            <h3 className="text-xl font-bold text-blue-900 mb-2">Accès gouvernemental</h3>
            <p className="text-blue-700 mb-4">Données nationales pour régulation du marché agricole</p>
            <button
              onClick={() => onNavigate("dashboard")}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              Ouvrir le tableau de bord
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
