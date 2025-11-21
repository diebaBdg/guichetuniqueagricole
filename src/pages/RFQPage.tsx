import { Clock, MapPin, Briefcase, ChevronRight } from "lucide-react"

interface RFQ {
  id: string
  title: string
  description: string
  category: string
  quantity: string
  budget: string
  region: string
  deadline: string
  status: "open" | "closed" | "awarded"
  quotes: number
  createdBy: string
  datePosted: string
}

export function RFQPage() {
  const rfqs: RFQ[] = [
    {
      id: "1",
      title: "Achat de tracteur pour coopérative agricole",
      description: "Recherche d'un tracteur 50-60 CV en bon état avec tous les papiers en règle",
      category: "Équipement lourd",
      quantity: "2 unités",
      budget: "4 - 5 millions FCFA",
      region: "Dakar",
      deadline: "2025-12-15",
      status: "open",
      quotes: 5,
      createdBy: "Coopérative Dakar Nord",
      datePosted: "2025-11-18",
    },
    {
      id: "2",
      title: "Semences certifiées pour saison 2026",
      description: "Besoin de semences de maïs et arachide pour 200 hectares",
      category: "Intrants agricoles",
      quantity: "100 sacs maïs + 50 sacs arachide",
      budget: "2 - 2.5 millions FCFA",
      region: "Thiès",
      deadline: "2025-12-01",
      status: "open",
      quotes: 8,
      createdBy: "Ferme Thiès Premium",
      datePosted: "2025-11-16",
    },
    {
      id: "3",
      title: "Service de transport de récolte",
      description: "Transport de 200 tonnes d'oignons du champ au marché",
      category: "Transport",
      quantity: "200 tonnes",
      budget: "1.5 - 2 millions FCFA",
      region: "Kaolack",
      deadline: "2025-11-30",
      status: "open",
      quotes: 3,
      createdBy: "Coopérative Oignons Kaolack",
      datePosted: "2025-11-14",
    },
    {
      id: "4",
      title: "Pompes d'irrigation solaire",
      description: "Installation de système d'irrigation solaire pour 5 hectares",
      category: "Équipement d'irrigation",
      quantity: "5 systèmes complets",
      budget: "3.5 - 4.5 millions FCFA",
      region: "Saint-Louis",
      deadline: "2025-12-20",
      status: "closed",
      quotes: 6,
      createdBy: "Ferme Vallée Saint-Louis",
      datePosted: "2025-11-10",
    },
  ]

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      open: "bg-green-100 text-green-800",
      closed: "bg-gray-100 text-gray-800",
      awarded: "bg-blue-100 text-blue-800",
    }
    return colors[status] || colors.open
  }

  const getStatusLabel = (status: string) => {
    const labels: Record<string, string> = {
      open: "Ouvert",
      closed: "Fermé",
      awarded: "Attribué",
    }
    return labels[status] || status
  }

  const isDeadlineSoon = (deadline: string) => {
    const days = Math.floor((new Date(deadline).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))
    return days <= 7 && days >= 0
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Appels d'Offres</h1>
        <p className="text-gray-600 mt-2">Trouvez les meilleures offres pour vos besoins agricoles</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
          <p className="text-sm text-blue-600 font-medium mb-2">Appels ouverts</p>
          <p className="text-3xl font-bold text-blue-900">{rfqs.filter((r) => r.status === "open").length}</p>
        </div>
        <div className="bg-green-50 border border-green-200 rounded-lg p-6">
          <p className="text-sm text-green-600 font-medium mb-2">Total de devis</p>
          <p className="text-3xl font-bold text-green-900">{rfqs.reduce((sum, r) => sum + r.quotes, 0)}</p>
        </div>
        <div className="bg-orange-50 border border-orange-200 rounded-lg p-6">
          <p className="text-sm text-orange-600 font-medium mb-2">Deadlines proches</p>
          <p className="text-3xl font-bold text-orange-900">{rfqs.filter((r) => isDeadlineSoon(r.deadline)).length}</p>
        </div>
      </div>

      <div className="space-y-4">
        {rfqs.map((rfq) => (
          <div
            key={rfq.id}
            className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow cursor-pointer"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-lg font-semibold text-gray-900">{rfq.title}</h3>
                  {isDeadlineSoon(rfq.deadline) && (
                    <span className="px-2 py-1 bg-red-100 text-red-700 text-xs font-medium rounded">Urgent</span>
                  )}
                </div>
                <p className="text-gray-600 text-sm mb-3">{rfq.description}</p>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                  <div>
                    <p className="text-xs text-gray-500 font-medium mb-1">Catégorie</p>
                    <p className="text-sm font-medium text-gray-900">{rfq.category}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 font-medium mb-1">Quantité</p>
                    <p className="text-sm font-medium text-gray-900">{rfq.quantity}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 font-medium mb-1">Budget</p>
                    <p className="text-sm font-medium text-green-600">{rfq.budget}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 font-medium mb-1">Devis reçus</p>
                    <p className="text-sm font-medium text-blue-600">{rfq.quotes} devis</p>
                  </div>
                </div>
              </div>
              <span
                className={`px-3 py-1 rounded-full text-sm font-medium whitespace-nowrap ml-4 ${getStatusColor(rfq.status)}`}
              >
                {getStatusLabel(rfq.status)}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-gray-200 text-sm text-gray-600">
              <div className="flex items-center gap-1">
                <MapPin className="w-4 h-4" />
                {rfq.region}
              </div>
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                Deadline: {new Date(rfq.deadline).toLocaleDateString("fr-FR")}
              </div>
              <div className="flex items-center gap-1">
                <Briefcase className="w-4 h-4" />
                {rfq.createdBy}
              </div>
              <div className="ml-auto">
                <ChevronRight className="w-4 h-4 text-gray-400" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
