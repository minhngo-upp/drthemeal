"use client"
import Link from "next/link"
import { useParams } from "next/navigation"
import { mockCases, statusConfig } from "@/lib/mock-data"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Trash2, Plus, Check } from "lucide-react"

export default function CaseDetailPage() {
  const { id } = useParams()
  const caseData = mockCases.find(c => c.id === id) || mockCases[0]
  const p = caseData.patient

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-20">
      <div className="flex items-center gap-4">
        <Link href="/cases">
          <Button variant="ghost" size="icon"><ArrowLeft size={20} /></Button>
        </Link>
        <h1 className="text-2xl font-bold flex-1">Ca #{caseData.id}</h1>
        <Badge variant="outline" className={statusConfig[caseData.status].bg + " " + statusConfig[caseData.status].text + " px-3 py-1 text-sm"}>
          {statusConfig[caseData.status].label}
        </Badge>
      </div>

      <Card className="bg-white border text-slate-800">
        <CardContent className="p-4 flex flex-col md:flex-row justify-between items-center gap-4">
           <div className="flex-1">
             <p className="font-bold text-lg">{p.fullName} • {p.age}T • {p.gender === 'male' ? 'Nam' : 'Nữ'} • BMI {p.anthropometrics.bmi}</p>
             <p className="text-sm text-slate-500 mt-1">Mục tiêu: <span className="text-slate-700 font-medium">{p.healthGoal}</span> | Dị ứng: <span className="text-slate-700 font-medium">Không</span></p>
           </div>
           <Link href={`/patients/${p.id}`}>
             <Button variant="outline" className="text-primary border-primary hover:bg-green-50">Xem hồ sơ đầy đủ →</Button>
           </Link>
        </CardContent>
      </Card>

      <Card className="bg-slate-900 border-none text-white">
         <CardContent className="p-4">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Dữ liệu từ App (7 ngày)</h3>
            <div className="flex justify-between items-end">
               <div className="flex gap-6">
                 <div>
                   <p className="text-2xl font-bold">2,150 <span className="text-sm font-normal text-slate-400">kcal</span></p>
                   <p className="text-xs text-slate-400">Calo TB</p>
                 </div>
                 <div className="flex gap-4 items-center pl-6 border-l border-slate-700">
                   <div><p className="font-bold text-blue-400">85g</p><p className="text-xs text-slate-400">P</p></div>
                   <div><p className="font-bold text-yellow-400">72g</p><p className="text-xs text-slate-400">L</p></div>
                   <div><p className="font-bold text-green-400">220g</p><p className="text-xs text-slate-400">G</p></div>
                 </div>
               </div>
               {/* Faux Sparkline */}
               <div className="w-32 h-10 flex items-end gap-1">
                 {[40, 60, 50, 70, 80, 55, 65].map((h, i) => (
                   <div key={i} className="flex-1 bg-green-500/50 rounded-t-sm" style={{height: `${h}%`}}></div>
                 ))}
               </div>
            </div>
         </CardContent>
      </Card>

      {/* Ghi chú */}
      <section className="space-y-4">
        <h2 className="text-lg font-bold border-b pb-2">GHI CHÚ KHÁM</h2>
        <div className="grid grid-cols-1 gap-4">
           {['Lý do khám', 'Tình trạng', 'Nhận định', 'Dặn dò'].map(label => (
             <div key={label} className="grid grid-cols-[120px_1fr] items-center gap-4">
                <label className="text-sm font-medium text-slate-600">{label}:</label>
                <Input className="bg-white" placeholder={`Nhập ${label.toLowerCase()}...`} defaultValue={label === 'Lý do khám' ? 'Bệnh nhân tái khám theo hẹn' : ''} />
             </div>
           ))}
        </div>
      </section>

      {/* Phác đồ */}
      <section className="space-y-4">
        <h2 className="text-lg font-bold border-b pb-2">PHÁC ĐỒ ĐIỀU TRỊ</h2>
        
        <div className="space-y-4">
           <div className="flex items-center justify-between">
              <h3 className="font-semibold text-slate-700">Thuốc/TPCN</h3>
              <Button variant="ghost" size="sm" className="text-primary">+ Thêm</Button>
           </div>
           <div className="bg-white border rounded-lg p-3 flex justify-between items-center group">
              <div className="flex gap-4 items-center">
                 <span className="font-bold">Omega-3</span>
                 <span className="text-slate-500 text-sm border-l border-r px-4">1000mg</span>
                 <span className="text-slate-500 text-sm">1 lần/ngày</span>
              </div>
              <Button variant="ghost" size="icon" className="text-red-500 opacity-0 group-hover:opacity-100"><Trash2 size={16}/></Button>
           </div>

           <div className="flex items-center justify-between pt-4">
              <h3 className="font-semibold text-slate-700">Thực đơn</h3>
              <p className="text-sm rounded bg-slate-100 px-2 py-1 font-medium">Calo 1800 | P 90g | L 55g | G 200g</p>
           </div>
           <div className="space-y-2">
              {[
                { time: '🌅', name: 'Phở gà', cal: 350 },
                { time: '🌞', name: 'Cơm gạo lứt + cá', cal: 500 },
                { time: '🌛', name: 'Salad ức gà', cal: 400 },
                { time: '🍎', name: 'Trái cây + sữa chua', cal: 200 }
              ].map((m, i) => (
                <div key={i} className="bg-white border-b last:border-0 p-3 flex justify-between items-center group rounded-t-lg last:rounded-b-lg">
                  <div className="flex gap-4 items-center">
                     <span className="text-xl">{m.time}</span>
                     <span className="font-medium text-slate-900">{m.name}</span>
                     <span className="text-slate-500 text-sm border-l pl-4">{m.cal} kcal</span>
                  </div>
                  <Button variant="ghost" size="icon" className="text-red-500 opacity-0 group-hover:opacity-100"><Trash2 size={16}/></Button>
                </div>
              ))}
              <Button variant="outline" className="w-full border-dashed text-slate-500 mt-2">+ Thêm bữa</Button>
           </div>

           <div className="flex items-center justify-between pt-4">
              <h3 className="font-semibold text-slate-700">Vận động</h3>
              <Button variant="ghost" size="sm" className="text-primary">+ Thêm</Button>
           </div>
           <div className="bg-white border rounded-lg p-3 flex justify-between items-center group">
              <div className="flex gap-4 items-center">
                 <span className="font-bold">Đi bộ</span>
                 <span className="text-slate-500 text-sm border-l border-r px-4">30 phút</span>
                 <span className="text-slate-500 text-sm">5 lần/tuần</span>
              </div>
              <Button variant="ghost" size="icon" className="text-red-500 opacity-0 group-hover:opacity-100"><Trash2 size={16}/></Button>
           </div>
        </div>
      </section>

      {/* Follow UP */}
      <section className="space-y-4">
        <h2 className="text-lg font-bold border-b pb-2">FOLLOW-UP</h2>
        <div className="grid grid-cols-[120px_1fr] items-center gap-4">
           <label className="text-sm font-medium text-slate-600">Hạn F/U:</label>
           <div className="flex items-center gap-4">
             <Input type="date" defaultValue="2026-03-28" className="w-auto" />
             <div className="flex items-center gap-2">
                <Badge variant="outline" className="bg-slate-100 cursor-pointer">Chưa</Badge>
                <Badge variant="outline" className="bg-slate-100 cursor-pointer">Đã LH</Badge>
                <Badge variant="outline" className="bg-orange-100 text-orange-800 cursor-pointer">Cần XL</Badge>
                <Badge variant="outline" className="bg-slate-100 cursor-pointer">Done</Badge>
             </div>
           </div>
        </div>
        <div className="grid grid-cols-[120px_1fr] items-start gap-4">
           <label className="text-sm font-medium text-slate-600 mt-2">Ghi chú:</label>
           <textarea className="w-full flex min-h-[80px] rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background outline-none focus:ring-2 focus:ring-ring" placeholder="Nhập ghi chú follow-up..."></textarea>
        </div>
      </section>

      <div className="flex items-center gap-4 pt-4 border-t sticky bottom-6 bg-slate-50 p-4 -mx-6 rounded-xl shadow-lg border-2 border-slate-200">
        <Button variant="secondary" className="flex-1 bg-white">Lưu nháp</Button>
        <Button className="flex-1 bg-green-600 hover:bg-green-700">Hoàn tất khám <Check size={16} className="ml-2"/></Button>
        <Button className="flex-1 bg-orange-500 hover:bg-orange-600 text-white border-0">💫 Gửi App</Button>
      </div>

      <section className="space-y-4 pt-10">
        <h2 className="text-sm font-bold text-slate-400 uppercase">Lịch sử khám trước</h2>
        <div className="space-y-2 border-l-2 ml-2 pl-4 border-slate-200">
          <div className="cursor-pointer hover:bg-slate-100 p-2 rounded">
             <p className="font-semibold text-sm">20/02/2026 — Khám lần đầu</p>
             <p className="text-xs text-slate-500">"Giảm cân..."</p>
          </div>
          <div className="cursor-pointer hover:bg-slate-100 p-2 rounded">
             <p className="font-semibold text-sm">15/01/2026 — Tái khám</p>
             <p className="text-xs text-slate-500">"Theo dõi mỡ máu..."</p>
          </div>
        </div>
      </section>

    </div>
  )
}
