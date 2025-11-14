"use client"

import { useState, useEffect } from "react"
import { Bell } from "lucide-react"

export default function TimeToBell() {
  const [timeLeft, setTimeLeft] = useState<string>("")

  useEffect(() => {
    const updateCountdown = () => {
      const now = new Date()
      const nextBell = new Date()
      nextBell.setHours(12, 0, 0, 0)

      if (now > nextBell) {
        nextBell.setHours(14, 0, 0, 0)
      }

      const diff = nextBell.getTime() - now.getTime()
      const hours = Math.floor(diff / (1000 * 60 * 60))
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
      const seconds = Math.floor((diff % (1000 * 60)) / 1000)

      setTimeLeft(
        `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`,
      )
    }

    updateCountdown()
    const interval = setInterval(updateCountdown, 1000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="bg-white rounded-lg shadow-lg border border-slate-200 overflow-hidden slide-up">
      <div className="bg-accent text-white p-3 flex items-center gap-2">
        <Bell className="w-4 h-4 animate-bounce" />
        <h3 className="font-bold text-sm">ZILE KADAR</h3>
      </div>

      <div className="p-4 text-center">
        <div className="font-mono text-3xl font-bold text-primary mb-2">{timeLeft}</div>
        <p className="text-xs text-slate-500">Sonraki zile kadar kalan süre</p>
      </div>
    </div>
  )
}
