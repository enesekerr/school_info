"use client"

import { useState, useEffect } from "react"
import TurkeyMap from "@/components/turkey-map"
import DateTimeWeather from "@/components/date-time-weather"
import ClassSchedule from "@/components/class-schedule"
import DutyTeachers from "@/components/duty-teachers"
import SpecialDays from "@/components/special-days"
import { BirthdayAnnouncementPanel, BirthdayScrolling } from "@/components/birthday-announcement"
import TimeToBell from "@/components/time-to-bell"
import QuoteOfDay from "@/components/quote-of-day"
import SchoolAnnouncements from "@/components/school-announcements"

export default function Home() {
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  if (!isMounted) {
    return null
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-4 overflow-hidden pb-24">
      {/* Background with glowing Turkey map */}
      <div className="fixed inset-0 pointer-events-none opacity-10 z-0">
        <TurkeyMap />
      </div>

      {/* Header with Turkish flag accents */}
      <div className="relative z-10 mb-6">
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className="w-1 h-12 bg-primary rounded-full glow-pulse"></div>
          <h1 className="text-center text-4xl md:text-5xl font-bold text-primary tracking-tight">
            Emine Gönen Ortaokulu
          </h1>
          <div className="w-1 h-12 bg-secondary rounded-full glow-pulse"></div>
        </div>
        <div className="flex justify-center gap-1 h-2">
          <div className="flex-1 bg-primary"></div>
          <div className="flex-1 bg-white"></div>
          <div className="flex-1 bg-secondary"></div>
        </div>
      </div>

      {/* Main content grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 relative z-10 max-w-7xl mx-auto">
        {/* Left Sidebar - Date, Time, Weather, Quote, and School Announcements */}
        <div className="lg:col-span-2 space-y-4">
          <DateTimeWeather />
          <QuoteOfDay />
          <SchoolAnnouncements />
        </div>

        {/* Center - School map and schedule */}
        <div className="lg:col-span-5 space-y-4">
          {/* Turkey Map with Flag */}
          <div className="bg-white rounded-lg p-6 shadow-lg border border-slate-200">
            <TurkeyMap isCenter={true} />
          </div>

          {/* Class Schedule */}
          <ClassSchedule />
        </div>

        {/* Right Sidebar - Other Info */}
        <div className="lg:col-span-3 space-y-4">
          <DutyTeachers />
          <SpecialDays />
          <BirthdayAnnouncementPanel />
          <TimeToBell />
        </div>
      </div>

      <BirthdayScrolling />
    </main>
  )
}
