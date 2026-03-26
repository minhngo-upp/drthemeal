"use client"
import Link from "next/link"
import { mockCases, statusConfig } from "@/lib/mock-data"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

export default function FollowUpPage() {
  const tabs = ["Chưa LH", "Đã LH", "Cần XL", "Xong"]
  const fuCases = mockCases.filter(c => c.status === "follow_up_needed" || c.status === "follow_up_done")

  return (
    <div className="space-y-6 max-w-5xl mx-auto bg-white p-6 rounded-xl border">
      <div className="flex flex-col gap-4 md:flex-row md:items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-900">Danh sách Follow-up</h1>
        <div className="flex gap-2">
           {tabs.map((t, i) => (
              <Button key={t} variant={i === 0 ? "default" : "ghost"} size="sm" className={i !== 0 ? "text-slate-600" : ""}>
                {t}
              </Button>
           ))}
        </div>
      </div>

      <Table>
        <TableHeader className="bg-slate-50">
          <TableRow>
            <TableHead>Bệnh nhân</TableHead>
            <TableHead>Hạn F/U</TableHead>
            <TableHead>Trạng thái</TableHead>
            <TableHead>Ghi chú</TableHead>
            <TableHead className="w-[100px]"></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {fuCases.map((c) => (
            <TableRow key={c.id}>
              <TableCell className="font-medium">{c.patient.fullName}</TableCell>
              <TableCell className="text-slate-600">
                {c.followUpDueDate ? new Date(c.followUpDueDate).toLocaleDateString("vi-VN") : 'N/A'}
              </TableCell>
              <TableCell>
                <Badge variant="outline" className={statusConfig[c.status].bg + " " + statusConfig[c.status].text}>
                  {statusConfig[c.status].label}
                </Badge>
              </TableCell>
              <TableCell className="text-slate-600 max-w-xs truncate" title={c.followUpNote}>
                {c.followUpNote || "-"}
              </TableCell>
              <TableCell>
                <Link href={`/cases/${c.id}`}><Button size="sm" variant="outline">Xem Ca</Button></Link>
              </TableCell>
            </TableRow>
          ))}
          {fuCases.length === 0 && (
            <TableRow><TableCell colSpan={5} className="text-center p-4">Không có ca cần Follow-up</TableCell></TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  )
}
