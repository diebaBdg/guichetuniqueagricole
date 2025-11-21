"use client"

import {
  Home,
  ShoppingCart,
  Package,
  TrendingUp,
  Wallet,
  FileText,
  BarChart3,
  LogOut,
  Menu,
  X,
  MessageCircle,
  User,
} from "lucide-react"
import { useAuth } from "../../contexts/AuthContext"
import { useState } from "react"

interface NavigationProps {
  currentPage: string
  onNavigate: (page: string) => void
}

export function Navigation({ currentPage, onNavigate }: NavigationProps) {
  const { profile, signOut } = useAuth()
  const [menuOpen, setMenuOpen] = useState(false)

  const getMenuItems = () => {
    const commonItems = [
      { id: "home", label: "Accueil", icon: Home },
      { id: "marketplace", label: "Marché", icon: ShoppingCart },
    ]

    if (profile?.role === "farmer") {
      return [
        ...commonItems,
        { id: "my-products", label: "Vendre", icon: Package },
        { id: "rfq", label: "Demandes", icon: FileText },
        { id: "wallet", label: "Finances", icon: Wallet },
        { id: "messages", label: "Messages", icon: MessageCircle },
      ]
    }

    if (profile?.role === "supplier") {
      return [
        ...commonItems,
        { id: "my-listings", label: "Annonces", icon: Package },
        { id: "rfq", label: "Offres", icon: FileText },
        { id: "wallet", label: "Portefeuille", icon: Wallet },
        { id: "messages", label: "Messages", icon: MessageCircle },
      ]
    }

    if (profile?.role === "buyer") {
      return [
        ...commonItems,
        { id: "rfq", label: "Mes Demandes", icon: FileText },
        { id: "wallet", label: "Portefeuille", icon: Wallet },
        { id: "messages", label: "Messages", icon: MessageCircle },
      ]
    }

    if (profile?.role === "government" || profile?.role === "admin") {
      return [
        { id: "dashboard", label: "Tableau de Bord", icon: BarChart3 },
        { id: "stocks", label: "Stocks", icon: Package },
        { id: "markets", label: "Marchés", icon: TrendingUp },
        { id: "alerts", label: "Alertes", icon: FileText },
      ]
    }

    return commonItems
  }

  const menuItems = getMenuItems()

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-8">
            <button onClick={() => onNavigate("home")} className="flex items-center cursor-pointer">
              <span className="text-2xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                🌾 Guichet Agricole
              </span>
            </button>

            <div className="hidden lg:flex space-x-1">
              {menuItems.map((item) => {
                const Icon = item.icon
                return (
                  <button
                    key={item.id}
                    onClick={() => onNavigate(item.id)}
                    className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-all font-medium ${
                      currentPage === item.id ? "bg-green-100 text-green-700" : "text-gray-600 hover:bg-gray-100"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{item.label}</span>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="hidden sm:flex items-center space-x-3">
              <button
                onClick={() => onNavigate("profile")}
                className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                title="Mon profil"
              >
                <User className="w-5 h-5" />
              </button>

              <div className="text-right">
                <p className="text-sm font-semibold text-gray-900">{profile?.full_name}</p>
                <p className="text-xs text-gray-500 capitalize">{profile?.role}</p>
              </div>
              <button
                onClick={() => signOut()}
                className="flex items-center space-x-2 px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              >
                <LogOut className="w-5 h-5" />
                <span className="text-sm">Déconnexion</span>
              </button>
            </div>

            <button onClick={() => setMenuOpen(!menuOpen)} className="lg:hidden p-2 hover:bg-gray-100 rounded-lg">
              {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="lg:hidden pb-4 space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    onNavigate(item.id)
                    setMenuOpen(false)
                  }}
                  className={`flex items-center space-x-2 w-full px-4 py-2 rounded-lg transition-all ${
                    currentPage === item.id ? "bg-green-100 text-green-700" : "text-gray-600 hover:bg-gray-100"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </button>
              )
            })}
            <div className="border-t border-gray-200 mt-4 pt-4">
              <button
                onClick={() => {
                  onNavigate("profile")
                  setMenuOpen(false)
                }}
                className="flex items-center space-x-2 w-full px-4 py-2 rounded-lg text-gray-600 hover:bg-gray-100"
              >
                <User className="w-5 h-5" />
                <span>Mon profil</span>
              </button>
              <button
                onClick={() => signOut()}
                className="flex items-center space-x-2 w-full px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors mt-2"
              >
                <LogOut className="w-5 h-5" />
                <span>Déconnexion</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
