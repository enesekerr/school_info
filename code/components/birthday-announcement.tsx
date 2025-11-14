"use client"

import { useState, useEffect } from "react"
import { Gift } from "lucide-react"

const birthdayStudents = [
  { name: "Zeynep Kaya", class: "7-A" },
  { name: "Emre Yılmaz", class: "8-B" },
  { name: "Ayşe Demir", class: "7-C" },
  { name: "Fatih Çetin", class: "6-A" },
  { name: "Merve Şahin", class: "8-A" },
  { name: "Ahmet Polat", class: "7-B" },
  { name: "Gülay Aslan", class: "6-B" },
  { name: "Deniz Köksal", class: "8-C" },
  { name: "Tuğçe Açar", class: "7-D" },
]

// Sidebar birthday announcement panel
export function BirthdayAnnouncementPanel() {
  return (
    <div className="bg-white rounded-lg shadow-lg border border-slate-200 overflow-hidden slide-up">
      <div className="bg-gradient-to-r from-primary to-red-500 text-white p-3 flex items-center gap-2">
        <Gift className="w-4 h-4" />
        <h3 className="font-bold text-sm">DOĞUM GÜNÜ</h3>
      </div>

      <div className="p-3 space-y-2">
        {birthdayStudents.length > 0 ? (
          birthdayStudents.slice(0, 3).map((student, index) => (
            <div
              key={index}
              className="p-2 bg-red-50 rounded border border-red-200 flex items-center justify-between hover:shadow-sm transition-shadow"
            >
              <span className="text-sm font-medium text-slate-700">{student.name}</span>
              <span className="text-xs bg-red-200 text-red-700 px-2 py-1 rounded">{student.class}</span>
            </div>
          ))
        ) : (
          <div className="p-4 text-center text-sm text-slate-500">Bu gün doğum günü yapan yok</div>
        )}
      </div>
    </div>
  )
}

// Bottom scrolling birthday announcements
export function BirthdayScrolling() {
  const [offset, setOffset] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setOffset((prev) => (prev + 1) % 100)
    }, 50)
    return () => clearInterval(interval)
  }, [])

  // Create repeated list for seamless scrolling
  const scrollingList = [...birthdayStudents, ...birthdayStudents]

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-gradient-to-r from-primary via-red-500 to-secondary text-white py-3 shadow-2xl z-50 overflow-hidden">
      <div className="flex items-center justify-center gap-4 h-full relative">
        <Gift className="w-5 h-5 flex-shrink-0" />
        <div className="overflow-hidden flex-1 h-full flex items-center">
          <div
            className="flex gap-8 whitespace-nowrap transition-transform"
            style={{
              transform: `translateX(-${offset * 2}px)`,
            }}
          >
            {scrollingList.map((student, index) => (
              <div key={index} className="flex items-center gap-3 px-4">
                <span className="font-semibold text-base">{student.name}</span>
                <span className="text-xs font-bold bg-white/20 px-2 py-1 rounded">{student.class}</span>
                <span className="text-lg">•</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

// Default export for backward compatibility
export default BirthdayAnnouncementPanel
