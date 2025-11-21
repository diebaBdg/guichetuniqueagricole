import { TrendingUp, TrendingDown, BarChart3, Calendar } from "lucide-react"

export function GovernmentMarketPage() {
  const marketData = [
    { product: "Riz", avgPrice: 450, prevPrice: 430, trend: "up", change: "+4.7%", volume: "125K tonnes/jour" },
    { product: "Maïs", avgPrice: 380, prevPrice: 400, trend: "down", change: "-5%", volume: "98K tonnes/jour" },
    { product: "Arachide", avgPrice: 650, prevPrice: 620, trend: "up", change: "+4.8%", volume: "45K tonnes/jour" },
    { product: "Oignon", avgPrice: 250, prevPrice: 280, trend: "down", change: "-10.7%", volume: "89K tonnes/jour" },
    { product: "Mil", avgPrice: 320, prevPrice: 310, trend: "up", change: "+3.2%", volume: "32K tonnes/jour" },
    { product: "Sorgho", avgPrice: 280, prevPrice: 290, trend: "down", change: "-3.4%", volume: "18K tonnes/jour" },
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Suivi des Marchés</h1>
        <p className="text-gray-600">Prix moyens nationaux et tendances du marché</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <BarChart3 className="w-8 h-8 text-blue-600" />
            <span className="text-sm text-gray-600 flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              Aujourd'hui
            </span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">425 FCFA</p>
          <p className="text-gray-600">Prix moyen national (référence riz)</p>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <TrendingUp className="w-8 h-8 text-green-600" />
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">+2.3%</p>
          <p className="text-gray-600">Variation depuis hier</p>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Produit</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Prix Moyen</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Variation</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Tendance</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Volume/Jour</th>
            </tr>
          </thead>
          <tbody>
            {marketData.map((item) => (
              <tr key={item.product} className="border-b border-gray-200 hover:bg-gray-50">
                <td className="px-6 py-4 font-semibold text-gray-900">{item.product}</td>
                <td className="px-6 py-4 text-lg font-bold text-gray-900">{item.avgPrice} FCFA/kg</td>
                <td
                  className={`px-6 py-4 font-medium flex items-center gap-1 ${item.trend === "up" ? "text-green-600" : "text-red-600"}`}
                >
                  {item.trend === "up" ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                  {item.change}
                </td>
                <td className="px-6 py-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${item.trend === "up" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}
                  >
                    {item.trend === "up" ? "Hausse" : "Baisse"}
                  </span>
                </td>
                <td className="px-6 py-4 text-gray-600">{item.volume}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
