"use client"

import { useState, useEffect } from "react"
import { BookOpen } from "lucide-react"

// --- 1. ADIM: TEMSİLİ VERİTABANI (O GÜNKÜ PROGRAMLAR) ---
// Veri yapımızı güncelledik. Artık her programın bir "sinifAdi" var.
// Gelecekte veritabanından o günün programlarını bu formatta çekeceksiniz.
const GUNUN_PROGRAMLARI = [
  {
    sinifAdi: "7/A",
    dersler: [
      { period: "1st Lesson", subject: "TDE", time: "08:00-08:45" },
      { period: "2nd Lesson", subject: "MATH", time: "08:50-09:35" },
      { period: "3rd Lesson", subject: "SCI", time: "09:40-10:25" },
      { period: "BREAK", subject: "", time: "10:25-10:45" },
      { period: "4th Lesson", subject: "ENG", time: "10:45-11:30" },
      { period: "5th Lesson", subject: "GEO", time: "11:35-12:20" },
      { period: "6th Lesson", subject: "MUSIC", time: "12:20-13:05" },
      { period: "BREAK", subject: "", time: "13:05-13:20" },
      { period: "7th Lesson", subject: "PE", time: "13:20-14:05" },
    ],
  },
  {
    sinifAdi: "7/B",
    dersler: [
      { period: "1st Lesson", subject: "ENG", time: "08:00-08:45" },
      { period: "2nd Lesson", subject: "GEO", time: "08:50-09:35" },
      { period: "3rd Lesson", subject: "ART", time: "09:40-10:25" },
      { period: "BREAK", subject: "", time: "10:25-10:45" },
      { period: "4th Lesson", subject: "TDE", time: "10:45-11:30" },
      { period: "5th Lesson", subject: "MATH", time: "11:35-12:20" },
      { period: "6th Lesson", subject: "PE", time: "12:20-13:05" },
      { period: "BREAK", subject: "", time: "13:05-13:20" },
      { period: "7th Lesson", subject: "SCI", time: "13:20-14:05" },
    ],
  },
  {
    sinifAdi: "8/A",
    dersler: [
      { period: "1st Lesson", subject: "MATH", time: "08:00-08:45" },
      { period: "2nd Lesson", subject: "SCI", time: "08:50-09:35" },
      { period: "3rd Lesson", subject: "MUSIC", time: "09:40-10:25" },
      { period: "BREAK", subject: "", time: "10:25-10:45" },
      { period: "4th Lesson", subject: "ENG", time: "10:45-11:30" },
      { period: "5th Lesson", subject: "ART", time: "11:35-12:20" },
      { period: "6th Lesson", subject: "GEO", time: "12:20-13:05" },
      { period: "BREAK", subject: "", time: "13:05-13:20" },
      { period: "7th Lesson", subject: "TDE", time: "13:20-14:05" },
    ],
  },
  // ... Kalan 21 programı da buraya bu formatta ekleyin ...
  // Örnek: { sinifAdi: "8/B", dersler: [...] },
]

// --- BİLEŞEN KODU ---
export default function ClassSchedule() {
  const [currentScheduleIndex, setCurrentScheduleIndex] = useState(0)

  useEffect(() => {
    // Programı her 5 saniyede bir döndür (5000 milisaniye)
    const interval = setInterval(() => {
      setCurrentScheduleIndex((prev) => (prev + 1) % GUNUN_PROGRAMLARI.length)
    }, 5000) // 10 dakika yerine 5 saniye yaptım, test etmeniz için
    return () => clearInterval(interval)
  }, [])

  // --- 2. ADIM: GÜNCEL VERİYİ ÇEKME ---
  // Artık o anki programı ve ders listesini bu şekilde alıyoruz
  const currentProgram = GUNUN_PROGRAMLARI[currentScheduleIndex]
  const lessons = currentProgram.dersler // Dersler artık currentProgram.dersler altında

  return (
    <div className="bg-white rounded-lg shadow-lg border border-slate-200 overflow-hidden slide-up">
      <div className="bg-gradient-to-r from-primary to-secondary text-white p-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <BookOpen className="w-5 h-5" />
          <h2 className="font-bold text-lg">DERS PROGRAMI</h2>
        </div>
        
        {/* --- 3. ADIM: GÜNCEL SINIF ADINI GÖSTERME --- */}
        {/* "Program 1/24" yerine artık sınıfın adını gösteriyoruz */}
        <span className="text-sm font-semibold bg-white/20 px-3 py-1 rounded-full">
          Sınıf: {currentProgram.sinifAdi}
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-slate-100 border-b border-slate-200">
              <th className="px-3 py-3 text-left font-semibold text-slate-700">Ders</th>
              <th className="px-3 py-3 text-center font-semibold text-slate-700">Ders Adı</th>
              <th className="px-3 py-3 text-right font-semibold text-slate-700">Saat</th>
            </tr>
          </thead>
          <tbody>
            {/* Değişiklik yok - 'lessons' dizisini map ediyoruz */}
            {lessons.map((lesson, index) => (
              <tr
                key={index}
                className={`border-b border-slate-100 hover:bg-slate-50 transition-colors ${
                  lesson.subject === "" ? "bg-yellow-50" : ""
                }`}
              >
                <td className="px-3 py-3 font-medium text-slate-700">{lesson.period}</td>
                <td className="px-3 py-3 text-center">
                  {lesson.subject ? (
                    <span className="inline-block px-3 py-1 bg-primary/10 text-primary font-semibold rounded">
                      {lesson.subject}
                    </span>
                  ) : (
                    <span className="text-slate-400">Arası</span>
                  )}
                </td>
                <td className="px-3 py-3 text-right text-slate-600 font-mono text-xs">{lesson.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}