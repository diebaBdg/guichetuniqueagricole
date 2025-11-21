"use client"

import { Package, TrendingUp, AlertTriangle, Download } from "lucide-react"
import { useState } from "react"

export function GovernmentStocksPage() {
  const [selectedRegion, setSelectedRegion] = useState("all")

  const stocks = [
    { id: 1, product: "Riz", region: "Dakar", quantity: 125000, unit: "tonnes", trend: "+5%", status: "stable" },
    { id: 2, product: "Maïs", region: "Thiès", quantity: 230000, unit: "tonnes", trend: "+12%", status: "surplus" },
    { id: 3, product: "Arachide", region: "Kaolack", quantity: 180000, unit: "tonnes", trend: "-3%", status: "stable" },
    { id: 4, product: "Mil", region: "Diourbel", quantity: 95000, unit: "tonnes", trend: "-8%", status: "deficit" },
    {
      id: 5,
      product: "Sorgho",
      region: "Saint-Louis",
      quantity: 65000,
      unit: "tonnes",
      trend: "+2%",
      status: "stable",
    },
    { id: 6, product: "Oignon", region: "Thiès", quantity: 320000, unit: "tonnes", trend: "+18%", status: "surplus" },
  ]

  const getStatusBadge = (status: string) => {
    const badges = {
      surplus: "bg-green-100 text-green-800",
      stable: "bg-blue-100 text-blue-800",
      deficit: "bg-red-100 text-red-800",
    }
    return badges[status as keyof typeof badges] || badges.stable
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Gestion des Stocks Nationaux</h1>
        <p className="text-gray-600">Suivi en temps réel des réserves par région et produit</p>
      </div>

      <div className="mb-6 flex gap-4">
        <select
          value={selectedRegion}
          onChange={(e) => setSelectedRegion(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
        >
          <option value="all">Toutes les régions</option>
          <option value="dakar">Dakar</option>
          <option value="thies">Thiès</option>
          <option value="kaolack">Kaolack</option>
          <option value="diourbel">Diourbel</option>
          <option value="saint-louis">Saint-Louis</option>
        </select>
        <button className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center gap-2">
          <Download className="w-4 h-4" />
          Exporter
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <Package className="w-8 h-8 text-blue-600" />
          </div>
          <p className="text-3xl font-bold text-gray-900">2.5M</p>
          <p className="text-gray-600 text-sm">Total stocks nationaux</p>
        </div>
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <TrendingUp className="w-8 h-8 text-green-600" />
          </div>
          <p className="text-3xl font-bold text-gray-900">+12%</p>
          <p className="text-gray-600 text-sm">Augmentation ce mois</p>
        </div>
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <AlertTriangle className="w-8 h-8 text-red-600" />
          </div>
          <p className="text-3xl font-bold text-gray-900">2</p>
          <p className="text-gray-600 text-sm">Produits en déficit</p>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Produit</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Région</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Quantité</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Tendance</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Statut</th>
            </tr>
          </thead>
          <tbody>
            {stocks.map((stock) => (
              <tr key={stock.id} className="border-b border-gray-200 hover:bg-gray-50">
                <td className="px-6 py-4 text-gray-900 font-medium">{stock.product}</td>
                <td className="px-6 py-4 text-gray-600">{stock.region}</td>
                <td className="px-6 py-4 font-semibold text-gray-900">
                  {(stock.quantity / 1000).toFixed(0)}K {stock.unit}
                </td>
                <td
                  className={`px-6 py-4 font-medium ${stock.trend.startsWith("+") ? "text-green-600" : "text-red-600"}`}
                >
                  {stock.trend}
                </td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusBadge(stock.status)}`}>
                    {stock.status.charAt(0).toUpperCase() + stock.status.slice(1)}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
