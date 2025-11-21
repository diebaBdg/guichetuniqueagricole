"use client"

import { Bell, Lock, User, Globe, CreditCard, LogOut } from "lucide-react"
import { useState } from "react"

interface SettingsPageProps {
  onNavigate: (page: string) => void
}

export function SettingsPage({ onNavigate }: SettingsPageProps) {
  const [settings, setSettings] = useState({
    emailNotifications: true,
    smsNotifications: false,
    marketingEmails: false,
    language: "fr",
    currency: "FCFA",
  })

  const settingsSections = [
    {
      id: "notifications",
      title: "Notifications",
      icon: Bell,
      description: "Gérez vos préférences de notifications",
    },
    {
      id: "security",
      title: "Sécurité",
      icon: Lock,
      description: "Mot de passe et authentification",
    },
    {
      id: "profile",
      title: "Profil",
      icon: User,
      description: "Informations personnelles",
    },
    {
      id: "preferences",
      title: "Préférences",
      icon: Globe,
      description: "Langue, devise et région",
    },
    {
      id: "billing",
      title: "Facturation",
      icon: CreditCard,
      description: "Méthodes de paiement",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Paramètres</h1>
        <p className="text-gray-600 mb-8">Personnalisez votre compte et vos préférences</p>

        <div className="space-y-4">
          {settingsSections.map((section) => {
            const Icon = section.icon
            return (
              <button
                key={section.id}
                className="w-full bg-white rounded-xl p-6 border border-gray-200 hover:border-green-600 hover:shadow-lg transition-all text-left"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-green-100 rounded-lg">
                      <Icon className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">{section.title}</h3>
                      <p className="text-gray-600 text-sm">{section.description}</p>
                    </div>
                  </div>
                  <span className="text-gray-400">›</span>
                </div>
              </button>
            )
          })}
        </div>

        <div className="mt-12 bg-white rounded-xl p-8 border border-gray-200">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Notifications</h2>
          <div className="space-y-6">
            <div className="flex items-center justify-between pb-6 border-b border-gray-200">
              <div>
                <h3 className="font-semibold text-gray-900">Notifications par email</h3>
                <p className="text-sm text-gray-600">Recevez les mises à jour importantes par email</p>
              </div>
              <input
                type="checkbox"
                checked={settings.emailNotifications}
                onChange={(e) => setSettings({ ...settings, emailNotifications: e.target.checked })}
                className="w-5 h-5 text-green-600 rounded cursor-pointer"
              />
            </div>

            <div className="flex items-center justify-between pb-6 border-b border-gray-200">
              <div>
                <h3 className="font-semibold text-gray-900">Notifications SMS</h3>
                <p className="text-sm text-gray-600">Recevez les alertes urgentes par SMS</p>
              </div>
              <input
                type="checkbox"
                checked={settings.smsNotifications}
                onChange={(e) => setSettings({ ...settings, smsNotifications: e.target.checked })}
                className="w-5 h-5 text-green-600 rounded cursor-pointer"
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-gray-900">Emails marketing</h3>
                <p className="text-sm text-gray-600">Recevez les offres spéciales et les promotions</p>
              </div>
              <input
                type="checkbox"
                checked={settings.marketingEmails}
                onChange={(e) => setSettings({ ...settings, marketingEmails: e.target.checked })}
                className="w-5 h-5 text-green-600 rounded cursor-pointer"
              />
            </div>
          </div>
        </div>

        <div className="mt-8 bg-red-50 rounded-xl p-8 border border-red-200">
          <h2 className="text-xl font-bold text-red-900 mb-4">Zone de danger</h2>
          <button className="flex items-center gap-2 px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium">
            <LogOut className="w-5 h-5" />
            Déconnexion
          </button>
        </div>
      </div>
    </div>
  )
}
