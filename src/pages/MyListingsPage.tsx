import { Edit2, Trash2, Eye, EyeOff, Plus } from "lucide-react"

interface Listing {
  id: string
  title: string
  category: string
  price: number
  unit: string
  quantity: number
  status: "active" | "paused" | "sold"
  views: number
  inquiries: number
  dateCreated: string
}

export function MyListingsPage() {
  const listings: Listing[] = [
    {
      id: "1",
      title: "Semences de maïs hybride certifiées",
      category: "Semences",
      price: 8500,
      unit: "kg",
      quantity: 250,
      status: "active",
      views: 342,
      inquiries: 18,
      dateCreated: "2025-11-10",
    },
    {
      id: "2",
      title: "Engrais NPK 15-15-15",
      category: "Engrais",
      price: 12000,
      unit: "sac 50kg",
      quantity: 150,
      status: "active",
      views: 256,
      inquiries: 12,
      dateCreated: "2025-11-15",
    },
    {
      id: "3",
      title: "Pompe manuelle 500L/h",
      category: "Équipement",
      price: 185000,
      unit: "unité",
      quantity: 5,
      status: "paused",
      views: 89,
      inquiries: 3,
      dateCreated: "2025-11-05",
    },
  ]

  const stats = [
    { label: "Total annonces", value: listings.length },
    { label: "Annonces actives", value: listings.filter((l) => l.status === "active").length },
    { label: "Vues totales", value: listings.reduce((sum, l) => sum + l.views, 0) },
    { label: "Demandes reçues", value: listings.reduce((sum, l) => sum + l.inquiries, 0) },
  ]

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      active: "bg-green-100 text-green-800",
      paused: "bg-yellow-100 text-yellow-800",
      sold: "bg-gray-100 text-gray-800",
    }
    return colors[status] || colors.active
  }

  const getStatusLabel = (status: string) => {
    const labels: Record<string, string> = {
      active: "Actif",
      paused: "En pause",
      sold: "Vendu",
    }
    return labels[status] || status
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Mes annonces</h1>
          <p className="text-gray-600 mt-2">Gérez vos annonces de produits et services</p>
        </div>
        <button className="flex items-center space-x-2 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
          <Plus className="w-5 h-5" />
          <span>Nouvelle annonce</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white rounded-lg p-6 border border-gray-200">
            <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
            <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Produit</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Prix</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Quantité</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Vues</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Demandes</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Statut</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Actions</th>
              </tr>
            </thead>
            <tbody>
              {listings.map((listing) => (
                <tr key={listing.id} className="border-b border-gray-200 hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div>
                      <p className="font-medium text-gray-900">{listing.title}</p>
                      <p className="text-sm text-gray-600">{listing.category}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <p className="font-medium text-gray-900">
                      {listing.price.toLocaleString("fr-FR")} / {listing.unit}
                    </p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-gray-900 font-medium">{listing.quantity.toLocaleString("fr-FR")}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-gray-900 font-medium">{listing.views}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-gray-900 font-medium">{listing.inquiries}</p>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(listing.status)}`}>
                      {getStatusLabel(listing.status)}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2">
                      <button className="p-2 hover:bg-gray-200 rounded-lg transition-colors">
                        <Edit2 className="w-4 h-4 text-gray-600" />
                      </button>
                      <button className="p-2 hover:bg-gray-200 rounded-lg transition-colors">
                        {listing.status === "active" ? (
                          <EyeOff className="w-4 h-4 text-gray-600" />
                        ) : (
                          <Eye className="w-4 h-4 text-gray-600" />
                        )}
                      </button>
                      <button className="p-2 hover:bg-red-100 rounded-lg transition-colors">
                        <Trash2 className="w-4 h-4 text-red-600" />
                      </button>
                    </div>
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
