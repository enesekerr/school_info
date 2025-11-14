"use client"

import { useState, useEffect } from "react"
import { Bell, AlertCircle, Calendar, Trophy, Megaphone } from "lucide-react"

interface Announcement {
  id: number
  title: string
  message: string
  date: string
  priority: "high" | "normal"
  icon: "bell" | "alert" | "calendar" | "trophy" | "megaphone"
}

const announcements: Announcement[] = [
  {
    id: 1,
    title: "Matematik Yarışması",
    message: "Matematik Olimpiyatı başvuruları 25 Kasım'a kadar açıktır.",
    date: "25 Kasım 2024",
    priority: "high",
    icon: "trophy",
  },
  {
    id: 2,
    title: "Fen Projesi Teslim",
    message: "Fen Bilgisi proje ödevleri 30 Kasım'a kadar teslim edilmelidir.",
    date: "30 Kasım 2024",
    priority: "high",
    icon: "alert",
  },
  {
    id: 3,
    title: "Rehberlik Hizmetleri",
    message: "Rehber öğretmen pazartesi ve çarşamba günleri 15:30-16:30 saatleri arasında uygun.",
    date: "Sürekli",
    priority: "normal",
    icon: "calendar",
  },
  {
    id: 4,
    title: "Kütüphane Etkinliği",
    message: "Kütüphane Etkinliği Cuma günü saat 14:00'de gerçekleşecektir.",
    date: "22 Kasım 2024",
    priority: "normal",
    icon: "bell",
  },
  {
    id: 5,
    title: "Beslenme Semineri",
    message: "Beslenme uzmanı tarafından 'Sağlıklı Beslenme' semineri yapılacaktır.",
    date: "29 Kasım 2024",
    priority: "normal",
    icon: "megaphone",
  },
  {
    id: 6,
    title: "Spor Günü",
    message: "Okul Spor Günü tüm sınıflardan takımlar oluşturularak yapılacak.",
    date: "5 Aralık 2024",
    priority: "normal",
    icon: "trophy",
  },
]

const getIcon = (iconType: string) => {
  const iconClass = "w-4 h-4"
  switch (iconType) {
    case "alert":
      return <AlertCircle className={iconClass} />
    case "calendar":
      return <Calendar className={iconClass} />
    case "trophy":
      return <Trophy className={iconClass} />
    case "megaphone":
      return <Megaphone className={iconClass} />
    default:
      return <Bell className={iconClass} />
  }
}

export default function SchoolAnnouncements() {
  const [visibleAnnouncements, setVisibleAnnouncements] = useState<Announcement[]>([])
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
    setVisibleAnnouncements(announcements.slice(0, 4))

    const interval = setInterval(() => {
      setVisibleAnnouncements((prev) => {
        const currentStartIndex = announcements.indexOf(prev[0])
        const nextStartIndex = (currentStartIndex + 1) % announcements.length
        return announcements.slice(nextStartIndex, nextStartIndex + 4).length > 0
          ? announcements.slice(nextStartIndex, nextStartIndex + 4)
          : announcements.slice(0, 4)
      })
    }, 20 * 1000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className={`transition-all duration-500 ${isLoaded ? "opacity-100" : "opacity-0"}`}>
      <h3 className="text-sm font-bold text-slate-700 px-1 mb-3 uppercase tracking-wide flex items-center gap-2">
        <Megaphone className="w-4 h-4 text-primary" />
        Okul Duyuruları
      </h3>
      <div className="space-y-2 max-h-96 overflow-y-auto">
        {visibleAnnouncements.map((announcement) => (
          <div
            key={announcement.id}
            className={`bg-white rounded-lg p-3 shadow-md border-l-4 transition-all duration-300 ${
              announcement.priority === "high" ? "border-l-primary bg-red-50" : "border-l-secondary bg-blue-50"
            }`}
          >
            <div className="flex items-start gap-2">
              <div
                className={`${announcement.priority === "high" ? "text-primary" : "text-secondary"} flex-shrink-0 mt-0.5`}
              >
                {getIcon(announcement.icon)}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-bold text-slate-800 leading-tight">{announcement.title}</p>
                <p className="text-xs text-slate-600 mt-1 leading-snug">{announcement.message}</p>
                <p className="text-xs text-slate-500 mt-1.5 font-medium">{announcement.date}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
