"use client"

import { useState, useEffect } from "react"
import { Cloud, Droplets, Wind } from "lucide-react"

export default function DateTimeWeather() {
  const [dateTime, setDateTime] = useState<string>("")
  const [weather, setWeather] = useState({ temp: 22, humidity: 65, wind: 12 })

  useEffect(() => {
    const updateDateTime = () => {
      const now = new Date()
      const formatted = now.toLocaleDateString("tr-TR", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      })
      const time = now.toLocaleTimeString("tr-TR")
      setDateTime(`${formatted}\n${time}`)
    }

    updateDateTime()
    const interval = setInterval(updateDateTime, 1000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="bg-white rounded-lg shadow-lg border border-slate-200 overflow-hidden">
      {/* Date and Time Card */}
      <div className="bg-gradient-to-br from-primary to-primary/80 text-white p-4 slide-up">
        <div className="text-sm font-semibold mb-2">TARİH & SAAT</div>
        <div className="font-mono text-sm leading-relaxed whitespace-pre-wrap break-words">{dateTime}</div>
      </div>

      {/* Weather Card */}
      <div className="p-4">
        <div className="text-sm font-semibold text-slate-700 mb-3">HAVA DURUMU</div>

        <div className="space-y-3">
          {/* Temperature */}
          <div className="flex items-center gap-3 p-2 bg-slate-50 rounded">
            <Cloud className="w-5 h-5 text-secondary" />
            <div className="flex-1">
              <div className="text-xs text-slate-500">Sıcaklık</div>
              <div className="font-semibold text-slate-700">{weather.temp}°C</div>
            </div>
          </div>

          {/* Humidity */}
          <div className="flex items-center gap-3 p-2 bg-slate-50 rounded">
            <Droplets className="w-5 h-5 text-blue-500" />
            <div className="flex-1">
              <div className="text-xs text-slate-500">Nem</div>
              <div className="font-semibold text-slate-700">{weather.humidity}%</div>
            </div>
          </div>

          {/* Wind */}
          <div className="flex items-center gap-3 p-2 bg-slate-50 rounded">
            <Wind className="w-5 h-5 text-slate-600" />
            <div className="flex-1">
              <div className="text-xs text-slate-500">Rüzgar</div>
              <div className="font-semibold text-slate-700">{weather.wind} km/h</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
