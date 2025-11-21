"use client"

import { AlertTriangle, CheckCircle, Clock, Bell } from "lucide-react"
import { useState } from "react"

export function GovernmentAlertsPage() {
  const [selectedFilter, setSelectedFilter] = useState("all")

  const alerts = [
    {
      id: 1,
      type: "surplus",
      title: "Surplus de oignon à Thiès",
      description: "Production supérieure à 120% des besoins normaux. Recommandation: Réduire les importations.",
      severity: "warning",
      date: "Aujourd'hui 14:30",
      region: "Thiès",
      status: "active",
    },
    {
      id: 2,
      type: "deficit",
      title: "Déficit de riz à Saint-Louis",
      description: "Stock insuffisant couvrant seulement 70% des besoins. Action urgente requise.",
      severity: "critical",
      date: "Aujourd'hui 12:15",
      region: "Saint-Louis",
      status: "active",
    },
    {
      id: 3,
      type: "price",
      title: "Hausse anormale du prix du maïs",
      description: "Augmentation de 15% en 48h. Possible spéculation. À investiguer.",
      severity: "warning",
      date: "Hier 16:45",
      region: "Diourbel",
      status: "investigating",
    },
    {
      id: 4,
      type: "import",
      title: "Importation massive prévue",
      description: "500K tonnes de riz importées. Peut affecter les prix locaux.",
      severity: "info",
      date: "Hier 09:20",
      region: "Dakar",
      status: "resolved",
    },
    {
      id: 5,
      type: "quality",
      title: "Problème de qualité détecté",
      description: "Lot d'arachide non conforme aux normes. Quarantaine recommandée.",
      severity: "warning",
      date: "Il y a 2 jours",
      region: "Kaolack",
      status: "resolved",
    },
  ]

  const getAlertIcon = (type: string) => {
    const icons = {
      surplus: "📈",
      deficit: "📉",
      price: "💹",
      import: "🚢",
      quality: "⚠️",
    }
    return icons[type as keyof typeof icons] || "📌"
  }

  const getSeverityColor = (severity: string) => {
    const colors = {
      critical: "bg-red-100 border-red-300 text-red-800",
      warning: "bg-orange-100 border-orange-300 text-orange-800",
      info: "bg-blue-100 border-blue-300 text-blue-800",
    }
    return colors[severity as keyof typeof colors] || colors.info
  }

  const getStatusIcon = (status: string) => {
    if (status === "active") return <Bell className="w-5 h-5 text-red-600" />
    if (status === "investigating") return <Clock className="w-5 h-5 text-orange-600" />
    return <CheckCircle className="w-5 h-5 text-green-600" />
  }

  const filteredAlerts = selectedFilter === "all" ? alerts : alerts.filter((a) => a.status === selectedFilter)

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Centre d'Alertes</h1>
        <p className="text-gray-600">Alertes en temps réel pour la régulation du marché agricole</p>
      </div>

      <div className="mb-6 flex gap-2">
        {["all", "active", "investigating", "resolved"].map((status) => (
          <button
            key={status}
            onClick={() => setSelectedFilter(status)}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              selectedFilter === status
                ? "bg-green-600 text-white"
                : "bg-white border border-gray-300 text-gray-700 hover:border-green-600"
            }`}
          >
            {status === "all" ? "Toutes" : status.charAt(0).toUpperCase() + status.slice(1)}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {filteredAlerts.map((alert) => (
          <div key={alert.id} className={`rounded-xl p-6 border-l-4 ${getSeverityColor(alert.severity)}`}>
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-4 flex-1">
                <span className="text-3xl">{getAlertIcon(alert.type)}</span>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-semibold">{alert.title}</h3>
                    <span className="px-2 py-1 bg-white bg-opacity-50 rounded text-xs font-medium">{alert.region}</span>
                  </div>
                  <p className="text-sm opacity-90 mb-2">{alert.description}</p>
                  <p className="text-xs opacity-75">{alert.date}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 ml-4">{getStatusIcon(alert.status)}</div>
            </div>
            {alert.status === "active" && (
              <div className="mt-4 flex gap-2">
                <button className="px-4 py-2 bg-white bg-opacity-30 rounded hover:bg-opacity-50 font-medium text-sm">
                  Voir détails
                </button>
                <button className="px-4 py-2 bg-white bg-opacity-30 rounded hover:bg-opacity-50 font-medium text-sm">
                  Prendre action
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="mt-12 bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl p-8 text-white">
        <div className="flex items-start gap-4">
          <AlertTriangle className="w-8 h-8 flex-shrink-0 mt-1" />
          <div>
            <h3 className="text-xl font-bold mb-2">Comment agir sur ces alertes?</h3>
            <ul className="text-blue-50 space-y-2">
              <li>
                • <strong>Surplus:</strong> Recommander export ou limiter importations
              </li>
              <li>
                • <strong>Déficit:</strong> Autoriser importations ciblées ou subventionner production locale
              </li>
              <li>
                • <strong>Prix anormal:</strong> Enquêter pour spéculation, intervenir si nécessaire
              </li>
              <li>
                • <strong>Qualité:</strong> Mettre en quarantaine et vérifier avec autorités compétentes
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
