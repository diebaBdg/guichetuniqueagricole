"use client"

import { Bell, X, CheckCircle, AlertCircle, Info } from "lucide-react"
import { useState } from "react"

interface NotificationsPageProps {
  onNavigate: (page: string) => void
}

export function NotificationsPage({ onNavigate }: NotificationsPageProps) {
  const [notifications, setNotifications] = useState([
    {
      id: "1",
      type: "success",
      title: "Commande confirmée",
      message: "Votre commande de 100kg de semences a été confirmée",
      timestamp: "2025-11-21 10:30",
      read: false,
    },
    {
      id: "2",
      type: "warning",
      title: "Produit faible en stock",
      message: "Vous avez moins de 50 unités de semences hybrides",
      timestamp: "2025-11-21 09:15",
      read: false,
    },
    {
      id: "3",
      type: "info",
      title: "Nouveau message",
      message: "Ferme Ndiaye vous a envoyé un message",
      timestamp: "2025-11-20 14:45",
      read: true,
    },
    {
      id: "4",
      type: "success",
      title: "Paiement reçu",
      message: "Paiement de 425,000 FCFA reçu de Acheteur Dakar",
      timestamp: "2025-11-20 11:20",
      read: true,
    },
  ])

  const getIcon = (type: string) => {
    switch (type) {
      case "success":
        return <CheckCircle className="w-6 h-6 text-green-600" />
      case "warning":
        return <AlertCircle className="w-6 h-6 text-yellow-600" />
      case "info":
        return <Info className="w-6 h-6 text-blue-600" />
      default:
        return <Info className="w-6 h-6 text-blue-600" />
    }
  }

  const getBgColor = (type: string) => {
    const colors: Record<string, string> = {
      success: "bg-green-50",
      warning: "bg-yellow-50",
      info: "bg-blue-50",
    }
    return colors[type] || colors["info"]
  }

  const handleDelete = (id: string) => {
    setNotifications(notifications.filter((n) => n.id !== id))
  }

  const unreadCount = notifications.filter((n) => !n.read).length

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
      <div className="max-w-3xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Notifications</h1>
            {unreadCount > 0 && (
              <p className="text-gray-600 mt-2">
                {unreadCount} notification{unreadCount > 1 ? "s" : ""} non lue{unreadCount > 1 ? "s" : ""}
              </p>
            )}
          </div>
          <button
            onClick={() => setNotifications(notifications.map((n) => ({ ...n, read: true })))}
            className="px-4 py-2 text-green-600 hover:bg-green-50 rounded-lg font-medium transition-colors"
          >
            Marquer tout comme lu
          </button>
        </div>

        <div className="space-y-4">
          {notifications.length === 0 ? (
            <div className="bg-white rounded-xl p-12 text-center border-2 border-dashed border-gray-300">
              <Bell className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Aucune notification</h3>
              <p className="text-gray-600">Vous êtes à jour avec vos notifications</p>
            </div>
          ) : (
            notifications.map((notification) => (
              <div
                key={notification.id}
                className={`rounded-xl p-6 border border-gray-200 ${getBgColor(notification.type)} ${!notification.read ? "border-l-4 border-l-green-600" : ""}`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4 flex-1">
                    {getIcon(notification.type)}
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold text-gray-900">{notification.title}</h3>
                        {!notification.read && <span className="w-2 h-2 bg-green-600 rounded-full"></span>}
                      </div>
                      <p className="text-gray-700 text-sm mb-2">{notification.message}</p>
                      <p className="text-xs text-gray-500">{notification.timestamp}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleDelete(notification.id)}
                    className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
                  >
                    <X className="w-5 h-5 text-gray-500" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
