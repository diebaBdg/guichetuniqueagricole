import type { LucideIcon } from "lucide-react"

interface StatsCardProps {
  label: string
  value: string | number
  icon?: LucideIcon
  change?: string
  color?: "green" | "blue" | "orange" | "red"
}

export function StatsCard({ label, value, icon: Icon, change, color = "blue" }: StatsCardProps) {
  const colorMap = {
    green: "text-green-600",
    blue: "text-blue-600",
    orange: "text-orange-600",
    red: "text-red-600",
  }

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
      <div className="flex items-center justify-between mb-4">
        {Icon && <Icon className={`w-8 h-8 ${colorMap[color]}`} />}
        {change && (
          <span className={`text-sm font-medium ${change.startsWith("+") ? "text-green-600" : "text-red-600"}`}>
            {change}
          </span>
        )}
      </div>
      <p className="text-2xl font-bold text-gray-900 mb-1">{value}</p>
      <p className="text-sm text-gray-600">{label}</p>
    </div>
  )
}
