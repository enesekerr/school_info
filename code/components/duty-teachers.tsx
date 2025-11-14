"use client"

import { Users } from "lucide-react"

const dutyTeachers = [
  { name: "Ayşe Öğretmen", class: "7-A" },
  { name: "Mehmet Bey", class: "7-B" },
  { name: "Fatma Hanım", class: "8-A" },
  { name: "Ali Bey", class: "8-B" },
]

export default function DutyTeachers() {
  return (
    <div className="bg-white rounded-lg shadow-lg border border-slate-200 overflow-hidden slide-up">
      <div className="bg-primary text-white p-3 flex items-center gap-2">
        <Users className="w-4 h-4" />
        <h3 className="font-bold text-sm">NÖBET ÖĞRETMENLERİ</h3>
      </div>

      <div className="p-3 space-y-2">
        {dutyTeachers.map((teacher, index) => (
          <div
            key={index}
            className="flex items-center justify-between p-2 hover:bg-slate-50 rounded transition-colors"
          >
            <span className="text-sm font-medium text-slate-700">{teacher.name}</span>
            <span className="text-xs bg-secondary/10 text-secondary px-2 py-1 rounded">{teacher.class}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
