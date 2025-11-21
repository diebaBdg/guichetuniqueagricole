"use client"

import { useState } from "react"
import { Search, Filter, MapPin, Phone, Star, Heart } from "lucide-react"

interface ListingData {
  id: string
  title: string
  category: string
  price: number
  unit: string
  seller: string
  region: string
  quantity: number
  image: string
  rating: number
  phone: string
  verified: boolean
}

export function MarketplacePage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [favorited, setFavorited] = useState<Set<string>>(new Set())

  const categories = [
    { id: "all", name: "Tous", icon: "🌾" },
    { id: "equipment", name: "Matériel", icon: "🚜" },
    { id: "seeds", name: "Semences", icon: "🌱" },
    { id: "production", name: "Production", icon: "🥬" },
    { id: "fertilizer", name: "Engrais", icon: "⚗️" },
  ]

  const listings: ListingData[] = [
    {
      id: "1",
      title: "Tracteur John Deere 5010",
      category: "equipment",
      price: 3500000,
      unit: "unité",
      seller: "Ferme Ndiaye",
      region: "Dakar",
      quantity: 2,
      image: "🚜",
      rating: 4.8,
      phone: "770000001",
      verified: true,
    },
    {
      id: "2",
      title: "Semences de maïs hybride certifiées",
      category: "seeds",
      price: 8500,
      unit: "kg",
      seller: "Supplies Awa",
      region: "Thiès",
      quantity: 500,
      image: "🌱",
      rating: 4.9,
      phone: "770000002",
      verified: true,
    },
    {
      id: "3",
      title: "Oignons frais de Diourbel",
      category: "production",
      price: 450,
      unit: "kg",
      seller: "Coopérative de Diourbel",
      region: "Diourbel",
      quantity: 50000,
      image: "🧅",
      rating: 4.7,
      phone: "770000010",
      verified: true,
    },
    {
      id: "4",
      title: "Pompe à eau solaire 500W",
      category: "equipment",
      price: 850000,
      unit: "unité",
      seller: "Tech Agricole",
      region: "Saint-Louis",
      quantity: 15,
      image: "💧",
      rating: 4.6,
      phone: "770000011",
      verified: true,
    },
    {
      id: "5",
      title: "Riz blanc décortiqué premium",
      category: "production",
      price: 520,
      unit: "kg",
      seller: "Rizerie Nationale",
      region: "Kaolack",
      quantity: 200000,
      image: "🍚",
      rating: 4.8,
      phone: "770000012",
      verified: true,
    },
    {
      id: "6",
      title: "Engrais NPK 15-15-15",
      category: "fertilizer",
      price: 12000,
      unit: "sac 50kg",
      seller: "Chimie Agricole Plus",
      region: "Ziguinchor",
      quantity: 300,
      image: "⚗️",
      rating: 4.5,
      phone: "770000013",
      verified: true,
    },
    {
      id: "7",
      title: "Charrette agricole 2 tonnes",
      category: "equipment",
      price: 450000,
      unit: "unité",
      seller: "Industrie Mécanique",
      region: "Dakar",
      quantity: 8,
      image: "🛒",
      rating: 4.4,
      phone: "770000014",
      verified: false,
    },
    {
      id: "8",
      title: "Tomates bio certifiées",
      category: "production",
      price: 1200,
      unit: "kg",
      seller: "Ferme Bio Vallée",
      region: "Thiès",
      quantity: 2000,
      image: "🍅",
      rating: 4.9,
      phone: "770000015",
      verified: true,
    },
  ]

  const filteredListings = listings.filter((listing) => {
    const matchesCategory = selectedCategory === "all" || listing.category === selectedCategory
    const matchesSearch =
      listing.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      listing.seller.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const toggleFavorite = (id: string) => {
    const newFavorited = new Set(favorited)
    if (newFavorited.has(id)) {
      newFavorited.delete(id)
    } else {
      newFavorited.add(id)
    }
    setFavorited(newFavorited)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Marketplace Agricole</h1>

          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Rechercher du matériel, des semences..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent bg-white"
              />
            </div>
            <button className="flex items-center justify-center space-x-2 px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors bg-white">
              <Filter className="w-5 h-5" />
              <span>Filtres</span>
            </button>
          </div>
        </div>

        <div className="flex gap-3 mb-8 overflow-x-auto pb-2">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`flex items-center space-x-2 px-6 py-3 rounded-lg whitespace-nowrap transition-all font-medium ${
                selectedCategory === category.id
                  ? "bg-gradient-to-r from-green-600 to-emerald-600 text-white shadow-lg"
                  : "bg-white border border-gray-200 text-gray-700 hover:border-green-600"
              }`}
            >
              <span className="text-xl">{category.icon}</span>
              <span>{category.name}</span>
            </button>
          ))}
        </div>

        {filteredListings.length === 0 ? (
          <div className="bg-white rounded-xl p-12 text-center border-2 border-dashed border-gray-300">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Aucune annonce trouvée</h3>
            <p className="text-gray-600">Essayez une autre recherche ou catégorie</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredListings.map((listing) => (
              <div
                key={listing.id}
                className="bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-xl transition-all overflow-hidden group"
              >
                <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-8 text-center text-4xl relative">
                  {listing.image}
                  <button
                    onClick={() => toggleFavorite(listing.id)}
                    className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-md hover:scale-110 transition-transform"
                  >
                    <Heart
                      className={`w-5 h-5 ${favorited.has(listing.id) ? "fill-red-500 text-red-500" : "text-gray-400"}`}
                    />
                  </button>
                </div>

                <div className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2 group-hover:text-green-600 transition-colors">
                    {listing.title}
                  </h3>

                  <div className="flex items-center justify-between mb-4">
                    <div className="text-2xl font-bold text-green-600">
                      {listing.price.toLocaleString("fr-FR")}
                      <span className="text-sm text-gray-600 font-normal"> / {listing.unit}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-medium text-gray-700">{listing.rating}</span>
                    </div>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-3 mb-4 space-y-2 text-sm">
                    <p className="font-medium text-gray-900">{listing.seller}</p>
                    <div className="flex items-center text-gray-600">
                      <MapPin className="w-4 h-4 mr-2" />
                      {listing.region}
                    </div>
                    <p className="text-gray-600">
                      Quantité: <strong>{listing.quantity.toLocaleString("fr-FR")}</strong>
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="flex items-center text-gray-600 text-sm">
                      <Phone className="w-4 h-4 mr-1" />
                      {listing.phone}
                    </div>
                    {listing.verified && (
                      <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded">
                        ✓ Vérifié
                      </span>
                    )}
                  </div>

                  <button className="w-full bg-gradient-to-r from-green-600 to-emerald-600 text-white py-2 rounded-lg hover:shadow-lg transition-all font-medium">
                    Contacter
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
