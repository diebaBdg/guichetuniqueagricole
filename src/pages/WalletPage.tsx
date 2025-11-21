"use client"

import { Wallet, Send, ArrowUpRight, ArrowDownLeft, Plus, Eye, EyeOff } from "lucide-react"
import { useState } from "react"

interface Transaction {
  id: string
  type: "send" | "receive"
  description: string
  amount: number
  date: string
  status: "completed" | "pending" | "failed"
  reference: string
}

export function WalletPage() {
  const [showBalance, setShowBalance] = useState(true)

  const balance = 2450000
  const pending = 350000

  const transactions: Transaction[] = [
    {
      id: "1",
      type: "receive",
      description: "Vente de semences - Acheteur Dakar",
      amount: 425000,
      date: "2025-11-18",
      status: "completed",
      reference: "REF-2025-001",
    },
    {
      id: "2",
      type: "send",
      description: "Achat de tracteur - Ferme Ndiaye",
      amount: 1800000,
      date: "2025-11-17",
      status: "completed",
      reference: "REF-2025-002",
    },
    {
      id: "3",
      type: "receive",
      description: "Service de transport - Coopérative Kaolack",
      amount: 280000,
      date: "2025-11-16",
      status: "completed",
      reference: "REF-2025-003",
    },
    {
      id: "4",
      type: "send",
      description: "Achat d'engrais - Chimie Agricole Plus",
      amount: 180000,
      date: "2025-11-15",
      status: "pending",
      reference: "REF-2025-004",
    },
    {
      id: "5",
      type: "receive",
      description: "Vente de riz - Marché central",
      amount: 625000,
      date: "2025-11-14",
      status: "completed",
      reference: "REF-2025-005",
    },
  ]

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      completed: "bg-green-100 text-green-800",
      pending: "bg-yellow-100 text-yellow-800",
      failed: "bg-red-100 text-red-800",
    }
    return colors[status] || colors.completed
  }

  const getStatusLabel = (status: string) => {
    const labels: Record<string, string> = {
      completed: "Complété",
      pending: "En attente",
      failed: "Échoué",
    }
    return labels[status] || status
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Mon portefeuille</h1>
        <p className="text-gray-600 mt-2">Gérez votre compte et vos transactions</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="lg:col-span-2">
          <div className="bg-gradient-to-br from-green-600 to-emerald-600 rounded-2xl p-8 text-white shadow-lg">
            <div className="flex items-center justify-between mb-12">
              <div className="flex items-center space-x-3">
                <Wallet className="w-8 h-8" />
                <span className="text-sm font-medium opacity-90">Solde disponible</span>
              </div>
              <button
                onClick={() => setShowBalance(!showBalance)}
                className="p-2 hover:bg-white hover:bg-opacity-20 rounded-lg transition-colors"
              >
                {showBalance ? <Eye className="w-5 h-5" /> : <EyeOff className="w-5 h-5" />}
              </button>
            </div>

            <p className="text-5xl font-bold mb-2">
              {showBalance ? `${balance.toLocaleString("fr-FR")} FCFA` : "••••••••"}
            </p>
            <p className="text-green-50 text-sm">
              {showBalance ? `En attente: ${pending.toLocaleString("fr-FR")} FCFA` : ""}
            </p>

            <div className="flex items-center space-x-4 mt-12">
              <button className="flex items-center space-x-2 px-6 py-3 bg-white text-green-600 rounded-lg font-medium hover:bg-green-50 transition-colors">
                <Send className="w-5 h-5" />
                <span>Envoyer</span>
              </button>
              <button className="flex items-center space-x-2 px-6 py-3 bg-white bg-opacity-20 text-white rounded-lg font-medium hover:bg-opacity-30 transition-colors">
                <Plus className="w-5 h-5" />
                <span>Recharger</span>
              </button>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <p className="text-sm text-gray-600 font-medium mb-2">Transactions ce mois</p>
            <p className="text-3xl font-bold text-gray-900">{transactions.length}</p>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <p className="text-sm text-gray-600 font-medium mb-2">En attente</p>
            <p className="text-3xl font-bold text-orange-600">{pending.toLocaleString("fr-FR")}</p>
            <p className="text-xs text-gray-500 mt-2">1 transaction</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-900">Historique des transactions</h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Type</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Description</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Montant</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Date</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Statut</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Référence</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((transaction) => (
                <tr key={transaction.id} className="border-b border-gray-200 hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        transaction.type === "send" ? "bg-red-100" : "bg-green-100"
                      }`}
                    >
                      {transaction.type === "send" ? (
                        <ArrowUpRight
                          className={`w-5 h-5 ${transaction.type === "send" ? "text-red-600" : "text-green-600"}`}
                        />
                      ) : (
                        <ArrowDownLeft className="w-5 h-5 text-green-600" />
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <p className="font-medium text-gray-900">{transaction.description}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className={`font-semibold ${transaction.type === "send" ? "text-red-600" : "text-green-600"}`}>
                      {transaction.type === "send" ? "-" : "+"}
                      {transaction.amount.toLocaleString("fr-FR")}
                    </p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-gray-900">{new Date(transaction.date).toLocaleDateString("fr-FR")}</p>
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(transaction.status)}`}
                    >
                      {getStatusLabel(transaction.status)}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm text-gray-600 font-mono">{transaction.reference}</p>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
