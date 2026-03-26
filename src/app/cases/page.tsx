"use client"
import Link from "next/link"
import { mockCases, statusConfig } from "@/lib/mock-data"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, ArrowRight } from "lucide-react"

export default function CasesPage() {
  const tabs = ["Tất cả", "Sắp khám", "Đã khám", "Cần F/U", "Tái khám", "Xong"]

  return (
    <div className="space-y-6 max-w-6xl mx-auto bg-white p-6 rounded-xl border">
      <div className="flex flex-col gap-4 md:flex-row md:items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-900">Ca khám</h1>
        <div className="flex flex-1 items-center gap-4 justify-end">
           <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0">
             {tabs.map((t, i) => (
                <Button key={t} variant={i === 0 ? "default" : "ghost"} size="sm" className={i !== 0 ? "text-slate-600" : ""}>
                  {t}
                </Button>
             ))}
           </div>
           <div className="relative w-64">
             <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
             <Input placeholder="Tìm bệnh nhân..." className="pl-9" />
           </div>
        </div>
      </div>

      <Table>
        <TableHeader className="bg-slate-50">
          <TableRow>
            <TableHead>Bệnh nhân</TableHead>
            <TableHead>Giờ (dd/MM/yyyy)</TableHead>
            <TableHead>Loại</TableHead>
            <TableHead>Trạng thái</TableHead>
            <TableHead className="w-[50px]"></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {mockCases.map((c) => {
            const date = new Date(c.appointmentDate)
            return (
              <TableRow key={c.id} className="cursor-pointer hover:bg-slate-50 transition-colors" onClick={() => window.location.href=`/cases/${c.id}`}>
                <TableCell className="font-medium">
                  <div className="flex items-center gap-3">
                     <Avatar className="h-8 w-8">
                       <AvatarImage src={c.patient.avatarUrl} />
                       <AvatarFallback>{c.patient.fullName.substring(0,2).toUpperCase()}</AvatarFallback>
                     </Avatar>
                     <span>{c.patient.fullName}</span>
                  </div>
                </TableCell>
                <TableCell className="text-slate-600">
                  {date.toLocaleTimeString("vi-VN", { hour: '2-digit', minute: '2-digit' })} • {date.toLocaleDateString("vi-VN")}
                </TableCell>
                <TableCell className="text-slate-600">
                  {c.appointmentType === "first_visit" ? "Khám mới" : "Tái khám"}
                </TableCell>
                <TableCell>
                  <Badge variant="outline" className={statusConfig[c.status].bg + " " + statusConfig[c.status].text}>
                    {statusConfig[c.status].label}
                  </Badge>
                </TableCell>
                <TableCell>
                  <ArrowRight size={16} className="text-slate-400" />
                </TableCell>
              </TableRow>
            )
          })}
        </TableBody>
      </Table>
    </div>
  )
}
