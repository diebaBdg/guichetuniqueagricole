"use client"

import { Heart, Star, MapPin } from "lucide-react"
import { useState } from "react"

interface ProductCardProps {
  id: string
  title: string
  price: number
  unit: string
  seller: string
  region: string
  rating: number
  image: string
  verified: boolean
  quantity: number
  onViewDetails?: () => void
  onFavorite?: (id: string) => void
}

export function ProductCard({
  id,
  title,
  price,
  unit,
  seller,
  region,
  rating,
  image,
  verified,
  quantity,
  onViewDetails,
  onFavorite,
}: ProductCardProps) {
  const [isFavorited, setIsFavorited] = useState(false)

  const handleFavorite = () => {
    setIsFavorited(!isFavorited)
    onFavorite?.(id)
  }

  return (
    <div
      className="bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-xl transition-all overflow-hidden group cursor-pointer"
      onClick={onViewDetails}
    >
      <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-8 text-center text-4xl relative">
        {image}
        <button
          onClick={(e) => {
            e.stopPropagation()
            handleFavorite()
          }}
          className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-md hover:scale-110 transition-transform"
        >
          <Heart className={`w-5 h-5 ${isFavorited ? "fill-red-500 text-red-500" : "text-gray-400"}`} />
        </button>
      </div>

      <div className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2 group-hover:text-green-600 transition-colors">
          {title}
        </h3>

        <div className="flex items-center justify-between mb-4">
          <div className="text-2xl font-bold text-green-600">
            {price.toLocaleString("fr-FR")}
            <span className="text-sm text-gray-600 font-normal"> / {unit}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span className="text-sm font-medium text-gray-700">{rating}</span>
          </div>
        </div>

        <div className="bg-gray-50 rounded-lg p-3 mb-4 space-y-2 text-sm">
          <p className="font-medium text-gray-900">{seller}</p>
          <div className="flex items-center text-gray-600">
            <MapPin className="w-4 h-4 mr-2" />
            {region}
          </div>
          <p className="text-gray-600">
            Stock: <strong>{quantity.toLocaleString("fr-FR")}</strong>
          </p>
        </div>

        {verified && (
          <span className="inline-block px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded mb-3">
            ✓ Vérifié
          </span>
        )}

        <button className="w-full bg-gradient-to-r from-green-600 to-emerald-600 text-white py-2 rounded-lg hover:shadow-lg transition-all font-medium">
          Voir détails
        </button>
      </div>
    </div>
  )
}
