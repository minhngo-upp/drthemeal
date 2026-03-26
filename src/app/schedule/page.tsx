"use client"
import * as React from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { mockTimeSlots, TimeSlot } from "@/lib/mock-data"
import { Settings, ChevronLeft, ChevronRight, X } from "lucide-react"

export default function SchedulePage() {
  const [selectedSlot, setSelectedSlot] = React.useState<TimeSlot | null>(null)
  const [bookingModal, setBookingModal] = React.useState<{date: string, time: string} | null>(null)
  
  const days = ["T2", "T3", "T4", "T5", "T6", "T7"]
  const dates = ["23/03", "24/03", "25/03", "26/03", "27/03", "28/03"]
  const times = ["08:00", "08:30", "09:00", "09:30", "10:00", "10:30", "11:00", "11:30", "14:00", "14:30", "15:00", "15:30", "16:00", "16:30"]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-900">Lịch khám</h1>
        <Button variant="outline" className="gap-2">
          <Settings size={16} /> Cài đặt giờ
        </Button>
      </div>

      <div className="flex items-center justify-between mb-4 bg-white p-2 rounded-lg border">
        <div className="flex gap-2">
          <Button variant="secondary" size="sm">Tuần</Button>
          <Button variant="ghost" size="sm">Ngày</Button>
          <Button variant="ghost" size="sm">Danh sách</Button>
        </div>
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon"><ChevronLeft size={20} /></Button>
          <span className="font-medium">Tuần 13 (23/03 - 29/03/2026)</span>
          <Button variant="ghost" size="icon"><ChevronRight size={20} /></Button>
        </div>
      </div>

      <Card className="overflow-hidden bg-white">
        <div className="grid grid-cols-[80px_repeat(6,_1fr)] border-b bg-slate-50">
          <div className="p-3 text-center text-sm font-medium text-slate-500 border-r">Giờ</div>
          {days.map((d, i) => (
            <div key={d} className="p-3 text-center border-r last:border-0 relative">
              <p className="font-semibold text-slate-900">{d}</p>
              <p className="text-xs text-slate-500">{dates[i]}</p>
              {dates[i] === "26/03" && <div className="absolute bottom-0 left-0 right-0 h-1 bg-primary"></div>}
            </div>
          ))}
        </div>

        <div className="max-h-[600px] overflow-y-auto">
          {times.map((t) => (
            <div key={t} className="grid grid-cols-[80px_repeat(6,_1fr)] border-b last:border-0">
              <div className="p-2 text-center text-sm text-slate-500 border-r bg-slate-50">{t}</div>
              {dates.map((d) => {
                const dateStr = `2026-03-${d.split('/')[0]}`
                const slot = mockTimeSlots.find(s => s.date === dateStr && s.startTime === t)
                
                return (
                  <div key={d} className="p-1 border-r last:border-0 relative min-h-[50px]">
                    {slot ? (
                      slot.isBooked ? (
                        <div 
                          onClick={() => setSelectedSlot(slot)}
                          className="bg-blue-50 border border-blue-200 rounded p-1 text-xs cursor-pointer hover:bg-blue-100 h-full flex flex-col justify-center"
                        >
                          <span className="font-semibold text-blue-800 line-clamp-1">{slot.patient?.fullName}</span>
                          <span className="text-blue-600 truncate">{slot.appointmentType === 'first_visit' ? 'Khám mới' : 'Tái khám'}</span>
                        </div>
                      ) : (
                        <div 
                          onClick={() => setBookingModal({ date: dateStr, time: t })}
                          className="bg-green-50/50 border border-dashed border-green-200 rounded p-1 text-xs cursor-pointer hover:bg-green-50 h-full flex items-center justify-center text-green-600 opacity-0 hover:opacity-100 transition-opacity"
                        >
                          + Đặt lịch
                        </div>
                      )
                    ) : (
                       // default empty slot
                       <div 
                        onClick={() => setBookingModal({ date: dateStr, time: t })}
                        className="bg-transparent rounded p-1 text-xs cursor-pointer hover:bg-slate-50 h-full flex items-center justify-center text-slate-400 opacity-0 hover:opacity-100 transition-opacity"
                      >
                        + Đặt lịch
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          ))}
        </div>
      </Card>

      {/* Popover/Modal Fallbacks */}
      {selectedSlot && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-sm bg-white shadow-xl">
            <div className="p-4 border-b flex justify-between items-center bg-slate-50 rounded-t-xl">
               <h3 className="font-semibold">Chi tiết Case</h3>
               <button onClick={() => setSelectedSlot(null)} className="text-slate-500 hover:bg-slate-200 rounded-full p-1"><X size={16}/></button>
            </div>
            <div className="p-6 space-y-4">
               <div>
                  <p className="text-lg font-bold">{selectedSlot.patient?.fullName}</p>
                  <p className="text-sm text-slate-500">{selectedSlot.date.split('-').reverse().join('/')} • {selectedSlot.startTime} - {selectedSlot.endTime}</p>
               </div>
               <div className="inline-block px-2 py-1 bg-blue-100 text-blue-800 text-xs font-semibold rounded">
                 {selectedSlot.appointmentType === 'first_visit' ? 'Khám lần đầu' : 'Tái khám'}
               </div>
               <div className="flex gap-2 pt-4">
                  <Button className="flex-1" onClick={() => window.location.href=`/cases/${selectedSlot.caseId || 'c1'}`}>Xem ca khám</Button>
                  <Button variant="destructive" className="flex-1">Hủy lịch</Button>
               </div>
            </div>
          </Card>
        </div>
      )}

      {bookingModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-md bg-white shadow-xl">
             <div className="p-4 border-b flex justify-between items-center bg-slate-50 rounded-t-xl">
               <h3 className="font-semibold text-lg">Đặt lịch khám</h3>
               <button onClick={() => setBookingModal(null)} className="text-slate-500 hover:bg-slate-200 rounded-full p-1"><X size={16}/></button>
            </div>
            <div className="p-6 space-y-4">
               <div className="grid grid-cols-2 gap-4">
                 <div>
                   <label className="text-xs font-medium text-slate-500">Ngày</label>
                   <p className="font-semibold">{bookingModal.date.split('-').reverse().join('/')}</p>
                 </div>
                 <div>
                   <label className="text-xs font-medium text-slate-500">Giờ</label>
                   <p className="font-semibold">{bookingModal.time}</p>
                 </div>
               </div>
               <div className="space-y-2">
                 <label className="text-sm font-medium">Bệnh nhân</label>
                 <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background outline-none focus:ring-2 focus:ring-ring">
                   <option value="">🔍 Cũ hoặc thêm mới...</option>
                   <option value="p1">Trần Văn An</option>
                   <option value="p2">Lê Thị Dung</option>
                 </select>
               </div>
               <div className="space-y-2">
                 <label className="text-sm font-medium">Loại khám</label>
                 <div className="flex gap-4">
                   <label className="flex items-center gap-2 text-sm"><input type="radio" name="type" defaultChecked /> Khám lần đầu</label>
                   <label className="flex items-center gap-2 text-sm"><input type="radio" name="type" /> Tái khám</label>
                 </div>
               </div>
               <div className="space-y-2">
                 <label className="text-sm font-medium">Ghi chú</label>
                 <textarea className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background outline-none focus:ring-2 focus:ring-ring" placeholder="Tình trạng, yêu cầu đặc biệt..."></textarea>
               </div>
               <div className="flex justify-end gap-2 pt-4">
                 <Button variant="outline" onClick={() => setBookingModal(null)}>Hủy</Button>
                 <Button onClick={() => setBookingModal(null)}>Đặt lịch</Button>
               </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  )
}
