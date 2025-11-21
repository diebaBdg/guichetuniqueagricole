"use client"

import { useState } from "react"
import { AuthProvider, useAuth } from "./contexts/AuthContext"
import { AuthPage } from "./pages/AuthPage"
import { HomePage } from "./pages/HomePage"
import { MarketplacePage } from "./pages/MarketplacePage"
import { ProductDetailPage } from "./pages/ProductDetailPage"
import { CreateListingPage } from "./pages/CreateListingPage"
import { MyListingsPage } from "./pages/MyListingsPage"
import { RFQPage } from "./pages/RFQPage"
import { WalletPage } from "./pages/WalletPage"
import { UserProfilePage } from "./pages/UserProfilePage"
import { MessagesPage } from "./pages/MessagesPage"
import { SettingsPage } from "./pages/SettingsPage"
import { NotificationsPage } from "./pages/NotificationsPage"
import { GovernmentDashboard } from "./pages/GovernmentDashboard"
import { GovernmentStocksPage } from "./pages/GovernmentStocksPage"
import { GovernmentMarketPage } from "./pages/GovernmentMarketPage"
import { GovernmentAlertsPage } from "./pages/GovernmentAlertsPage"
import { Navigation } from "./components/Layout/Navigation"

function AppContent() {
  const { user, loading } = useAuth()
  const [currentPage, setCurrentPage] = useState("home")

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-green-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Chargement...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return <AuthPage />
  }

  const renderPage = () => {
    switch (currentPage) {
      case "home":
        return <HomePage onNavigate={setCurrentPage} />
      case "marketplace":
        return <MarketplacePage />
      case "product-detail":
        return <ProductDetailPage onNavigate={setCurrentPage} />
      case "my-listings":
      case "my-products":
        return <MyListingsPage />
      case "create-listing":
        return <CreateListingPage onNavigate={setCurrentPage} />
      case "rfq":
        return <RFQPage />
      case "wallet":
        return <WalletPage />
      case "profile":
        return <UserProfilePage onNavigate={setCurrentPage} />
      case "messages":
        return <MessagesPage onNavigate={setCurrentPage} />
      case "settings":
        return <SettingsPage onNavigate={setCurrentPage} />
      case "notifications":
        return <NotificationsPage onNavigate={setCurrentPage} />
      case "dashboard":
        return <GovernmentDashboard />
      case "stocks":
        return <GovernmentStocksPage />
      case "prices":
      case "markets":
        return <GovernmentMarketPage />
      case "alerts":
        return <GovernmentAlertsPage />
      default:
        return (
          <div className="max-w-7xl mx-auto px-4 py-8">
            <div className="bg-white rounded-xl p-12 text-center border-2 border-dashed border-gray-300">
              <div className="text-6xl mb-4">🚧</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Section en développement</h3>
              <p className="text-gray-600 mb-6">Cette fonctionnalité sera bientôt disponible.</p>
              <button
                onClick={() => setCurrentPage("home")}
                className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                Retour à l'accueil
              </button>
            </div>
          </div>
        )
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation currentPage={currentPage} onNavigate={setCurrentPage} />
      {renderPage()}
    </div>
  )
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  )
}

export default App
