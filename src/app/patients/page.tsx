"use client"
import Link from "next/link"
import { mockPatients } from "@/lib/mock-data"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { Search, ArrowRight } from "lucide-react"

export default function PatientsPage() {
  return (
    <div className="space-y-6 max-w-6xl mx-auto bg-white p-6 rounded-xl border">
      <div className="flex flex-col gap-4 md:flex-row md:items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-900">Danh sách Bệnh nhân</h1>
        <div className="relative w-64">
           <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
           <Input placeholder="Tìm bệnh nhân..." className="pl-9" />
        </div>
      </div>

      <Table>
        <TableHeader className="bg-slate-50">
          <TableRow>
            <TableHead>Bệnh nhân</TableHead>
            <TableHead>Giới tính / Tuổi</TableHead>
            <TableHead>SĐT</TableHead>
            <TableHead>Mục tiêu</TableHead>
            <TableHead className="w-[50px]"></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {mockPatients.map((p) => {
            return (
              <TableRow key={p.id} className="cursor-pointer hover:bg-slate-50 transition-colors" onClick={() => window.location.href=`/patients/${p.id}`}>
                <TableCell className="font-medium">
                  <div className="flex items-center gap-3">
                     <Avatar className="h-8 w-8">
                       <AvatarImage src={p.avatarUrl} />
                       <AvatarFallback>{p.fullName.substring(0,2).toUpperCase()}</AvatarFallback>
                     </Avatar>
                     <span>{p.fullName}</span>
                  </div>
                </TableCell>
                <TableCell className="text-slate-600">
                  {p.gender === 'male' ? 'Nam' : 'Nữ'} • {p.age}T
                </TableCell>
                <TableCell className="text-slate-600">{p.phone}</TableCell>
                <TableCell className="text-slate-600">{p.healthGoal}</TableCell>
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
