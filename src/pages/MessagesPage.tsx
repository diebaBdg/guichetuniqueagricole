"use client"

import { Send, Search, MoreVertical, Paperclip } from "lucide-react"
import { useState } from "react"

interface MessagesPageProps {
  onNavigate: (page: string) => void
}

export function MessagesPage({ onNavigate }: MessagesPageProps) {
  const [selectedChat, setSelectedChat] = useState("1")
  const [messageText, setMessageText] = useState("")

  const chats = [
    {
      id: "1",
      name: "Ferme Ndiaye",
      lastMessage: "Merci pour la livraison rapide",
      timestamp: "10:30",
      unread: 2,
      status: "online",
      avatar: "🚜",
    },
    {
      id: "2",
      name: "Coopérative Dakar",
      lastMessage: "Quand pouvez-vous livrer?",
      timestamp: "Hier",
      unread: 0,
      status: "offline",
      avatar: "🤝",
    },
    {
      id: "3",
      name: "Tech Agricole",
      lastMessage: "Accord pour la date de livraison",
      timestamp: "Lundi",
      unread: 0,
      status: "online",
      avatar: "💡",
    },
  ]

  const messages = {
    "1": [
      {
        id: "1",
        sender: "Ferme Ndiaye",
        text: "Bonjour, avez-vous les semences en stock?",
        timestamp: "09:15",
        isSent: false,
      },
      { id: "2", sender: "Vous", text: "Oui, nous avons 500kg en stock", timestamp: "09:20", isSent: true },
      {
        id: "3",
        sender: "Ferme Ndiaye",
        text: "Parfait! Je voudrais commander 100kg",
        timestamp: "09:30",
        isSent: false,
      },
      { id: "4", sender: "Vous", text: "Confirmé. Livraison en 3 jours", timestamp: "09:35", isSent: true },
      { id: "5", sender: "Ferme Ndiaye", text: "Merci pour la livraison rapide", timestamp: "10:30", isSent: false },
    ],
  }

  const currentChat = chats.find((c) => c.id === selectedChat)
  const chatMessages = messages[selectedChat as keyof typeof messages] || []

  const handleSendMessage = () => {
    if (messageText.trim()) {
      alert("Message envoyé!")
      setMessageText("")
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Messagerie</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[600px]">
          <div className="bg-white rounded-xl border border-gray-200 flex flex-col">
            <div className="p-4 border-b border-gray-200">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Rechercher conversations..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm"
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto">
              {chats.map((chat) => (
                <button
                  key={chat.id}
                  onClick={() => setSelectedChat(chat.id)}
                  className={`w-full p-4 border-b border-gray-100 text-left hover:bg-gray-50 transition-colors ${selectedChat === chat.id ? "bg-green-50" : ""}`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-3 flex-1">
                      <div className="text-2xl">{chat.avatar}</div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-gray-900 truncate">{chat.name}</p>
                        <p className="text-sm text-gray-600 truncate">{chat.lastMessage}</p>
                      </div>
                    </div>
                    {chat.unread > 0 && (
                      <span className="bg-green-600 text-white text-xs font-medium px-2 py-1 rounded-full">
                        {chat.unread}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-gray-500">{chat.timestamp}</p>
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200 flex flex-col">
            {currentChat ? (
              <>
                <div className="p-4 border-b border-gray-200 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="text-3xl">{currentChat.avatar}</div>
                    <div>
                      <h2 className="font-semibold text-gray-900">{currentChat.name}</h2>
                      <p className={`text-xs ${currentChat.status === "online" ? "text-green-600" : "text-gray-500"}`}>
                        {currentChat.status === "online" ? "En ligne" : "Hors ligne"}
                      </p>
                    </div>
                  </div>
                  <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                    <MoreVertical className="w-5 h-5 text-gray-600" />
                  </button>
                </div>

                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                  {chatMessages.map((msg) => (
                    <div key={msg.id} className={`flex ${msg.isSent ? "justify-end" : "justify-start"}`}>
                      <div
                        className={`max-w-xs px-4 py-2 rounded-lg ${
                          msg.isSent ? "bg-green-600 text-white" : "bg-gray-100 text-gray-900"
                        }`}
                      >
                        <p className="text-sm">{msg.text}</p>
                        <p className={`text-xs mt-1 ${msg.isSent ? "text-green-100" : "text-gray-600"}`}>
                          {msg.timestamp}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="p-4 border-t border-gray-200">
                  <div className="flex items-center gap-2">
                    <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                      <Paperclip className="w-5 h-5 text-gray-600" />
                    </button>
                    <input
                      type="text"
                      value={messageText}
                      onChange={(e) => setMessageText(e.target.value)}
                      onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                      placeholder="Écrivez votre message..."
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                    <button
                      onClick={handleSendMessage}
                      className="p-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                    >
                      <Send className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex items-center justify-center h-full">
                <p className="text-gray-500">Sélectionnez une conversation</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
