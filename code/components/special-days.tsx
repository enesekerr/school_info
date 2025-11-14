"use client"

import { Calendar } from "lucide-react"

const specialDays = [
  { name: "Cumhuriyet Bayramı", date: "29 Ekim" },
  { name: "Öğretmenler Günü", date: "24 Nisan" },
  { name: "Yarıyıl Tatili", date: "17-31 Ocak" },
]

export default function SpecialDays() {
  return (
    <div className="bg-white rounded-lg shadow-lg border border-slate-200 overflow-hidden slide-up">
      <div className="bg-secondary text-white p-3 flex items-center gap-2">
        <Calendar className="w-4 h-4" />
        <h3 className="font-bold text-sm">ÖZEL GÜNLER</h3>
      </div>

      <div className="p-3 space-y-2">
        {specialDays.map((day, index) => (
          <div
            key={index}
            className="p-2 bg-gradient-to-r from-secondary/5 to-primary/5 rounded border-l-2 border-secondary hover:shadow-sm transition-shadow"
          >
            <div className="text-xs font-semibold text-slate-700">{day.name}</div>
            <div className="text-xs text-slate-500">{day.date}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
