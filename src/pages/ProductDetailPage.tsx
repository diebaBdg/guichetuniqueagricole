"use client"

import { Star, MapPin, Phone, Heart, MessageCircle } from "lucide-react"
import { useState } from "react"

interface ProductDetailPageProps {
  onNavigate: (page: string) => void
}

export function ProductDetailPage({ onNavigate }: ProductDetailPageProps) {
  const [isFavorited, setIsFavorited] = useState(false)
  const [quantity, setQuantity] = useState(1)

  const product = {
    id: "1",
    title: "Semences de maïs hybride certifiées",
    category: "Semences",
    price: 8500,
    unit: "kg",
    seller: "Supplies Awa",
    region: "Thiès",
    rating: 4.9,
    reviews: 47,
    phone: "770000002",
    verified: true,
    image: "🌱",
    description:
      "Semences de maïs hybride de première qualité, certifiées par le SENASEM. Rendement moyen: 8-10 tonnes/hectare. Résistantes aux maladies courantes.",
    quantityAvailable: 500,
    minOrder: 10,
    deliveryTime: "3-5 jours",
    specifications: [
      "Variété: Maïs hybride amélioré",
      "Rendement: 8-10 tonnes/hectare",
      "Cycle: 90-100 jours",
      "Certifié SENASEM",
      "Couleur: Jaune",
    ],
    reviews_list: [
      { name: "Ferme Ndiaye", rating: 5, comment: "Excellent produit, très satisfait de la qualité" },
      { name: "Coopérative Dakar", rating: 5, comment: "Livraison rapide et produit conforme" },
      { name: "Farmer Thiès", rating: 4, comment: "Bon produit, bon prix" },
    ],
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <button
          onClick={() => onNavigate("marketplace")}
          className="mb-6 text-green-600 hover:text-green-700 font-medium"
        >
          ← Retour au marketplace
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-12 text-center text-6xl">
            {product.image}
          </div>

          <div>
            <div className="mb-6">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.title}</h1>
              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${i < Math.floor(product.rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`}
                    />
                  ))}
                </div>
                <span className="text-sm text-gray-600">
                  {product.rating} ({product.reviews} avis)
                </span>
              </div>
            </div>

            <div className="mb-6 pb-6 border-b border-gray-200">
              <p className="text-4xl font-bold text-green-600 mb-2">
                {product.price.toLocaleString("fr-FR")} FCFA
                <span className="text-lg text-gray-600 font-normal"> / {product.unit}</span>
              </p>
              <p className="text-gray-600">
                Quantité disponible:{" "}
                <strong>
                  {product.quantityAvailable.toLocaleString("fr-FR")} {product.unit}
                </strong>
              </p>
            </div>

            <div className="mb-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Quantité</label>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setQuantity(Math.max(product.minOrder, quantity - 1))}
                    className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                  >
                    -
                  </button>
                  <input
                    type="number"
                    value={quantity}
                    onChange={(e) =>
                      setQuantity(Math.max(product.minOrder, Number.parseInt(e.target.value) || product.minOrder))
                    }
                    className="w-20 px-4 py-2 border border-gray-300 rounded-lg text-center"
                  />
                  <button
                    onClick={() => setQuantity(Math.min(product.quantityAvailable, quantity + 1))}
                    className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                  >
                    +
                  </button>
                  <span className="text-sm text-gray-600 ml-4">
                    Min: {product.minOrder} {product.unit}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button className="bg-gradient-to-r from-green-600 to-emerald-600 text-white py-3 rounded-lg hover:shadow-lg transition-all font-medium flex items-center justify-center gap-2">
                  <MessageCircle className="w-5 h-5" />
                  Commander
                </button>
                <button
                  onClick={() => setIsFavorited(!isFavorited)}
                  className={`border-2 py-3 rounded-lg font-medium transition-all flex items-center justify-center gap-2 ${
                    isFavorited
                      ? "border-red-500 bg-red-50 text-red-600"
                      : "border-gray-300 text-gray-700 hover:border-red-500"
                  }`}
                >
                  <Heart className={`w-5 h-5 ${isFavorited ? "fill-red-500" : ""}`} />
                  Aimer
                </button>
              </div>
            </div>

            <div className="bg-gray-50 rounded-xl p-6 mb-6">
              <h3 className="font-semibold text-gray-900 mb-4">Informations du vendeur</h3>
              <div className="space-y-3">
                <p className="text-gray-900 font-medium">{product.seller}</p>
                <div className="flex items-center gap-2 text-gray-600">
                  <MapPin className="w-4 h-4" />
                  {product.region}
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Phone className="w-4 h-4" />
                  {product.phone}
                </div>
                {product.verified && (
                  <span className="inline-block px-3 py-1 bg-green-100 text-green-700 text-sm font-medium rounded">
                    ✓ Vendeur vérifié
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl p-8 border border-gray-200 mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Description</h2>
              <p className="text-gray-700 leading-relaxed mb-6">{product.description}</p>

              <h3 className="text-lg font-semibold text-gray-900 mb-4">Spécifications</h3>
              <ul className="space-y-2">
                {product.specifications.map((spec, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-700">
                    <span className="text-green-600 font-bold">✓</span>
                    {spec}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white rounded-xl p-8 border border-gray-200">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Avis clients</h2>
              <div className="space-y-6">
                {product.reviews_list.map((review, i) => (
                  <div key={i} className="pb-6 border-b border-gray-200 last:border-b-0">
                    <div className="flex items-center justify-between mb-2">
                      <p className="font-semibold text-gray-900">{review.name}</p>
                      <div className="flex gap-1">
                        {[...Array(5)].map((_, j) => (
                          <Star
                            key={j}
                            className={`w-4 h-4 ${j < review.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`}
                          />
                        ))}
                      </div>
                    </div>
                    <p className="text-gray-700">{review.comment}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl p-6 border border-gray-200 sticky top-8">
              <h3 className="font-semibold text-gray-900 mb-4">Livraison</h3>
              <div className="space-y-3 text-sm text-gray-700">
                <div>
                  <p className="font-medium text-gray-900">Délai de livraison</p>
                  <p>{product.deliveryTime}</p>
                </div>
                <div className="pt-4 border-t border-gray-200">
                  <p className="font-medium text-gray-900">Coût total estimé</p>
                  <p className="text-2xl font-bold text-green-600 mt-2">
                    {(product.price * quantity).toLocaleString("fr-FR")} FCFA
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
