import { TrendingUp, Package, AlertTriangle, DollarSign } from "lucide-react"

export function GovernmentDashboard() {
  const stats = [
    {
      label: "Production Totale",
      value: "2.5M tonnes",
      change: "+12%",
      icon: Package,
      color: "green",
    },
    {
      label: "Prix Moyen",
      value: "450 FCFA/kg",
      change: "+5%",
      icon: DollarSign,
      color: "blue",
    },
    {
      label: "Stocks Disponibles",
      value: "850K tonnes",
      change: "-8%",
      icon: TrendingUp,
      color: "orange",
    },
    {
      label: "Alertes Actives",
      value: "3",
      change: "",
      icon: AlertTriangle,
      color: "red",
    },
  ]

  const regions = [
    { name: "Dakar", production: 125000, price: 450, status: "stable" },
    { name: "Thiès", production: 230000, price: 420, status: "surplus" },
    { name: "Saint-Louis", production: 180000, price: 480, status: "stable" },
    { name: "Diourbel", production: 210000, price: 440, status: "deficit" },
    { name: "Kaolack", production: 195000, price: 460, status: "stable" },
  ]

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      surplus: "text-green-600 bg-green-50",
      stable: "text-blue-600 bg-blue-50",
      deficit: "text-red-600 bg-red-50",
    }
    return colors[status] || colors.stable
  }

  const getStatusLabel = (status: string) => {
    const labels: Record<string, string> = {
      surplus: "Excédent",
      stable: "Stable",
      deficit: "Déficit",
    }
    return labels[status] || status
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Tableau de Bord National</h1>
        <p className="text-gray-600">Suivi de la production agricole et régulation du marché</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <div key={stat.label} className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
              <div className="flex items-center justify-between mb-4">
                <Icon className={`w-8 h-8 text-${stat.color}-600`} />
                {stat.change && (
                  <span
                    className={`text-sm font-medium ${stat.change.startsWith("+") ? "text-green-600" : "text-red-600"}`}
                  >
                    {stat.change}
                  </span>
                )}
              </div>
              <p className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</p>
              <p className="text-sm text-gray-600">{stat.label}</p>
            </div>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Production par Région</h2>
          <div className="space-y-4">
            {regions.map((region) => (
              <div key={region.name} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-semibold text-gray-900">{region.name}</p>
                  <p className="text-sm text-gray-600">
                    {(region.production / 1000).toFixed(0)}K tonnes • {region.price} FCFA/kg
                  </p>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(region.status)}`}>
                  {getStatusLabel(region.status)}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Alertes & Recommandations</h2>
          <div className="space-y-4">
            <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg">
              <div className="flex items-start space-x-3">
                <AlertTriangle className="w-5 h-5 text-orange-600 mt-0.5" />
                <div>
                  <p className="font-semibold text-orange-900">Production d'oignon en surplus</p>
                  <p className="text-sm text-orange-700 mt-1">
                    La région de Thiès prévoit un excédent de 50K tonnes. Recommandation: Limiter les importations.
                  </p>
                  <button className="mt-2 text-sm font-medium text-orange-600 hover:text-orange-700">
                    Voir les détails →
                  </button>
                </div>
              </div>
            </div>

            <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
              <div className="flex items-start space-x-3">
                <AlertTriangle className="w-5 h-5 text-red-600 mt-0.5" />
                <div>
                  <p className="font-semibold text-red-900">Déficit de riz à Diourbel</p>
                  <p className="text-sm text-red-700 mt-1">
                    Stock insuffisant pour couvrir la demande. Recommandation: Autoriser imports ciblés.
                  </p>
                  <button className="mt-2 text-sm font-medium text-red-600 hover:text-red-700">
                    Voir les détails →
                  </button>
                </div>
              </div>
            </div>

            <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
              <div className="flex items-start space-x-3">
                <Package className="w-5 h-5 text-green-600 mt-0.5" />
                <div>
                  <p className="font-semibold text-green-900">Bonne récolte de maïs</p>
                  <p className="text-sm text-green-700 mt-1">
                    Production nationale couvre 95% des besoins. Pas d'action requise.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl p-8 text-white">
        <h2 className="text-2xl font-bold mb-4">Outil d'aide à la décision</h2>
        <p className="text-blue-50 mb-6">
          Ce tableau de bord permet aux ministères (Agriculture, Commerce, Économie) de suivre la production nationale
          en temps réel et d'anticiper les mesures économiques nécessaires pour protéger les agriculteurs locaux.
        </p>
        <div className="grid md:grid-cols-3 gap-4 text-sm">
          <div className="bg-blue-500 bg-opacity-30 p-4 rounded-lg">
            <p className="font-semibold mb-1">📊 Données en temps réel</p>
            <p className="text-blue-100">Stocks, prix, prévisions</p>
          </div>
          <div className="bg-blue-500 bg-opacity-30 p-4 rounded-lg">
            <p className="font-semibold mb-1">🚨 Alertes automatiques</p>
            <p className="text-blue-100">Surplus, déficits, fluctuations</p>
          </div>
          <div className="bg-blue-500 bg-opacity-30 p-4 rounded-lg">
            <p className="font-semibold mb-1">🎯 Recommandations</p>
            <p className="text-blue-100">Import/export, régulation</p>
          </div>
        </div>
      </div>
    </div>
  )
}
