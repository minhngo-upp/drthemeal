import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { mockDoctor } from "@/lib/mock-data"
import { Badge } from "@/components/ui/badge"

export default function SettingsPage() {
  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">Cài đặt</h1>

      <Card className="bg-white border">
        <CardHeader>
          <CardTitle>Hồ sơ Bác sĩ</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center gap-6">
            <div className="h-24 w-24 rounded-full bg-slate-200 border-4 border-white shadow-md overflow-hidden flex items-center justify-center text-4xl font-bold text-slate-400">
              <img src={mockDoctor.avatarUrl} alt="Avatar" className="w-full h-full object-cover" />
            </div>
            <div>
              <h2 className="text-2xl font-bold">{mockDoctor.fullName}</h2>
              <p className="text-slate-600 font-medium">{mockDoctor.specialization}</p>
              <Badge variant="secondary" className="mt-2 text-green-700 bg-green-50">{mockDoctor.clinicName}</Badge>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs text-slate-500 font-semibold uppercase">Email liên hệ</label>
              <p className="p-2 bg-slate-50 rounded border text-sm">{mockDoctor.email}</p>
            </div>
            <div className="space-y-1">
              <label className="text-xs text-slate-500 font-semibold uppercase">Số điện thoại</label>
              <p className="p-2 bg-slate-50 rounded border text-sm">0901234567</p>
            </div>
            <div className="space-y-1">
              <label className="text-xs text-slate-500 font-semibold uppercase">Giờ khám bệnh</label>
              <p className="p-2 bg-slate-50 rounded border text-sm">08:00 - 17:00 (T2-T6)</p>
            </div>
            <div className="space-y-1">
              <label className="text-xs text-slate-500 font-semibold uppercase">Mật khẩu</label>
              <p className="p-2 bg-slate-50 rounded border text-sm">••••••••</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
