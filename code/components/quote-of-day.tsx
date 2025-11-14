"use client"

import { useState, useEffect } from "react"
import { Lightbulb } from "lucide-react"

const quotes = [
  { text: "Başarı bir yolculuktur, varış noktası değildir.", author: "Atasözü" },
  { text: "Eğitim, geleceğin anahtarıdır.", author: "Nelson Mandela" },
  { text: "Her gün yeni bir fırsat, yeni bir başlangıç.", author: "Ralph Marston" },
  { text: "Hayal etmeyi bırakma, çünkü hayaller gerçeğin başlangıcıdır.", author: "Atasözü" },
  { text: "Başarısızlık, başarıya giden yoldaki bir adımdır.", author: "Thomas Edison" },
  {
    text: "Kendi seviyesinden yapılan iş, başkaları tarafından yapılandan daha değerlidir.",
    author: "Mustafa Kemal Atatürk",
  },
  { text: "Öğrenmek istemeyenleri öğretmek kimseye kalmamıştır.", author: "Atasözü" },
  { text: "Bugün attığın adımlar, yarının başarısını belirler.", author: "İnsanlar" },
  { text: "Çalışmak, başarının en güvenilir yoludur.", author: "Atasözü" },
  { text: "Hiçbir şey imkansız; ancak zor olanlar var.", author: "Atasözü" },
]

export default function QuoteOfDay() {
  const [currentQuote, setCurrentQuote] = useState(quotes[0])
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
    const interval = setInterval(
      () => {
        const randomIndex = Math.floor(Math.random() * quotes.length)
        setCurrentQuote(quotes[randomIndex])
      },
      4 * 60 * 60 * 1000,
    )

    return () => clearInterval(interval)
  }, [])

  return (
    <div
      className={`bg-gradient-to-r from-primary to-secondary rounded-lg p-4 text-white shadow-lg border border-slate-200 transition-all duration-500 ${
        isLoaded ? "opacity-100 scale-100" : "opacity-0 scale-95"
      }`}
    >
      <div className="flex items-start gap-3">
        <Lightbulb className="w-5 h-5 flex-shrink-0 mt-1" />
        <div className="flex-1 min-w-0">
          <p className="text-xs font-semibold mb-2 opacity-90 uppercase tracking-wide">Günün Sözü</p>
          <p className="text-sm font-medium leading-relaxed text-pretty">{currentQuote.text}</p>
          <p className="text-xs mt-2 opacity-75 text-right italic">— {currentQuote.author}</p>
        </div>
      </div>
    </div>
  )
}
