import { ArrowUpRight, ArrowDownLeft } from "lucide-react"

interface TransactionCardProps {
  type: "send" | "receive"
  description: string
  amount: number
  date: string
  status: "completed" | "pending" | "failed"
  reference: string
}

export function TransactionCard({ type, description, amount, date, status, reference }: TransactionCardProps) {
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
    <div className="bg-white rounded-lg p-4 border border-gray-200 hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          <div
            className={`w-10 h-10 rounded-full flex items-center justify-center ${
              type === "send" ? "bg-red-100" : "bg-green-100"
            }`}
          >
            {type === "send" ? (
              <ArrowUpRight className={`w-5 h-5 ${type === "send" ? "text-red-600" : "text-green-600"}`} />
            ) : (
              <ArrowDownLeft className="w-5 h-5 text-green-600" />
            )}
          </div>
          <div>
            <p className="font-medium text-gray-900 text-sm">{description}</p>
            <p className="text-xs text-gray-500">{new Date(date).toLocaleDateString("fr-FR")}</p>
          </div>
        </div>
        <div className="text-right">
          <p className={`font-semibold text-sm ${type === "send" ? "text-red-600" : "text-green-600"}`}>
            {type === "send" ? "-" : "+"}
            {amount.toLocaleString("fr-FR")}
          </p>
          <span className={`inline-block px-2 py-0.5 rounded text-xs font-medium ${getStatusColor(status)}`}>
            {getStatusLabel(status)}
          </span>
        </div>
      </div>
      <p className="text-xs text-gray-600 font-mono text-right">{reference}</p>
    </div>
  )
}
