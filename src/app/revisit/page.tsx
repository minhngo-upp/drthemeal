"use client"
import Link from "next/link"
import { mockCases } from "@/lib/mock-data"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"

export default function RevisitPage() {
  const revisitCases = mockCases.filter(c => c.status === "revisit_due")

  return (
    <div className="space-y-6 max-w-5xl mx-auto bg-white p-6 rounded-xl border">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-900">Danh sách đến hạn Tái khám</h1>
      </div>

      <Table>
        <TableHeader className="bg-slate-50">
          <TableRow>
            <TableHead>Bệnh nhân</TableHead>
            <TableHead>SĐT</TableHead>
            <TableHead>Hạn Tái khám</TableHead>
            <TableHead>Lần gần nhất</TableHead>
            <TableHead className="w-[120px]"></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {revisitCases.map((c) => (
            <TableRow key={c.id}>
              <TableCell className="font-medium">{c.patient.fullName}</TableCell>
              <TableCell className="text-slate-600">{c.patient.phone}</TableCell>
              <TableCell className="text-red-500 font-semibold">
                {c.revisitDueDate ? new Date(c.revisitDueDate).toLocaleDateString("vi-VN") : 'N/A'}
              </TableCell>
              <TableCell className="text-slate-600">
                {new Date(c.appointmentDate).toLocaleDateString("vi-VN")}
              </TableCell>
              <TableCell>
                <Link href="/schedule"><Button size="sm">Đặt lịch</Button></Link>
              </TableCell>
            </TableRow>
          ))}
          {revisitCases.length === 0 && (
            <TableRow><TableCell colSpan={5} className="text-center p-4">Không có ca tái khám</TableCell></TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  )
}
