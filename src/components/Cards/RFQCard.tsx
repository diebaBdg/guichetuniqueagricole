"use client"

import { Clock, MapPin, ChevronRight, AlertCircle } from "lucide-react"

interface RFQCardProps {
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
  isUrgent?: boolean
  onClick?: () => void
}

export function RFQCard({
  title,
  description,
  category,
  quantity,
  budget,
  region,
  deadline,
  status,
  quotes,
  isUrgent,
  onClick,
}: RFQCardProps) {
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

  return (
    <div
      className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow cursor-pointer"
      onClick={onClick}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
            {isUrgent && (
              <span className="px-2 py-1 bg-red-100 text-red-700 text-xs font-medium rounded flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                Urgent
              </span>
            )}
          </div>
          <p className="text-gray-600 text-sm mb-3">{description}</p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
            <div>
              <p className="text-xs text-gray-500 font-medium mb-1">Catégorie</p>
              <p className="text-sm font-medium text-gray-900">{category}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500 font-medium mb-1">Quantité</p>
              <p className="text-sm font-medium text-gray-900">{quantity}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500 font-medium mb-1">Budget</p>
              <p className="text-sm font-medium text-green-600">{budget}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500 font-medium mb-1">Devis</p>
              <p className="text-sm font-medium text-blue-600">{quotes} reçus</p>
            </div>
          </div>
        </div>
        <span className={`px-3 py-1 rounded-full text-sm font-medium whitespace-nowrap ml-4 ${getStatusColor(status)}`}>
          {getStatusLabel(status)}
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-gray-200 text-sm text-gray-600">
        <div className="flex items-center gap-1">
          <MapPin className="w-4 h-4" />
          {region}
        </div>
        <div className="flex items-center gap-1">
          <Clock className="w-4 h-4" />
          {new Date(deadline).toLocaleDateString("fr-FR")}
        </div>
        <div className="ml-auto">
          <ChevronRight className="w-4 h-4 text-gray-400" />
        </div>
      </div>
    </div>
  )
}
