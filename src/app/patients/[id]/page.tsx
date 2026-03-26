"use client"
import * as React from "react"
import Link from "next/link"
import { useParams } from "next/navigation"
import { mockPatients, biochemLevelConfig } from "@/lib/mock-data"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { ArrowLeft, TrendingDown, CheckSquare, Plus } from "lucide-react"
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, ReferenceLine, BarChart, Bar, Legend } from "recharts"

export default function PatientProfilePage() {
  const { id } = useParams()
  const p = mockPatients.find(x => x.id === id) || mockPatients[0]
  const [activeTab, setActiveTab] = React.useState("nhan-trac")

  // Mock charting data
  const weightData = [
    { name: 'Th10', weight: 89 }, { name: 'Th11', weight: 88 },
    { name: 'Th12', weight: 87.5 }, { name: 'Th1', weight: 88.2 },
    { name: 'Th2', weight: 87 }, { name: 'Th3', weight: 85 }
  ]
  const macroData = p.dietaryIntake.nutritionLogs.slice(0, 7).reverse().map(l => ({
    name: l.date.substring(5, 10), P: l.protein, L: l.fat, G: l.carb
  }))
  const caloData = p.dietaryIntake.nutritionLogs.slice(0, 30).reverse().map(l => ({
    name: l.date.substring(5, 10), calo: l.totalCalories
  }))

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-20">
      <div className="flex items-center gap-4">
        <Link href="/patients">
          <Button variant="ghost" size="icon"><ArrowLeft size={20} /></Button>
        </Link>
        <h1 className="text-2xl font-bold flex-1">Hồ sơ Bệnh nhân</h1>
      </div>

      <Card className="bg-white border text-slate-800">
        <CardContent className="p-6 flex items-start gap-6">
           <Avatar className="h-24 w-24">
             <AvatarImage src={p.avatarUrl} />
             <AvatarFallback className="text-xl">{p.fullName.substring(0,2).toUpperCase()}</AvatarFallback>
           </Avatar>
           <div className="space-y-2 flex-1">
             <h2 className="text-2xl font-bold uppercase">{p.fullName}</h2>
             <div className="text-slate-600 font-medium">
               <span>{p.age} tuổi • {p.gender === 'male' ? 'Nam' : 'Nữ'} • {p.phone}</span>
             </div>
             <div className="flex flex-col md:flex-row gap-4 mt-2 text-sm">
               <div className="bg-slate-50 px-3 py-1.5 rounded-md border flex gap-2">
                 <span className="text-slate-500">Mục tiêu:</span>
                 <span className="font-semibold">{p.healthGoal}</span>
               </div>
               <div className="bg-slate-50 px-3 py-1.5 rounded-md border flex gap-2">
                 <span className="text-slate-500">BS phụ trách:</span>
                 <span className="font-semibold">BS. Nguyễn Minh Trí</span>
               </div>
             </div>
           </div>
        </CardContent>
      </Card>

      <Tabs>
        <TabsList className="grid w-full grid-cols-4 bg-slate-200 p-1 rounded-lg">
          <TabsTrigger value="nhan-trac" activeValue={activeTab} onTabChange={setActiveTab}>Nhân trắc</TabsTrigger>
          <TabsTrigger value="sinh-hoa" activeValue={activeTab} onTabChange={setActiveTab}>Sinh hóa</TabsTrigger>
          <TabsTrigger value="lam-sang" activeValue={activeTab} onTabChange={setActiveTab}>Lâm sàng</TabsTrigger>
          <TabsTrigger value="khau-phan" activeValue={activeTab} onTabChange={setActiveTab}>Khẩu phần</TabsTrigger>
        </TabsList>

        <TabsContent value="nhan-trac" activeValue={activeTab} className="space-y-4">
           <div className="grid grid-cols-2 md:grid-cols-3 gap-4 pt-4">
              <Card>
                <CardContent className="p-4">
                  <p className="text-sm font-medium text-slate-500">Cân nặng</p>
                  <p className="text-3xl font-bold mt-1">{p.anthropometrics.weight} <span className="text-lg">kg</span></p>
                  <div className="flex items-center text-sm text-green-600 mt-2 font-medium">
                    <TrendingDown size={16} className="mr-1" /> 2kg / 1th
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <p className="text-sm font-medium text-slate-500">Chiều cao</p>
                  <p className="text-3xl font-bold mt-1">{p.anthropometrics.height} <span className="text-lg">cm</span></p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <p className="text-sm font-medium text-slate-500">BMI</p>
                  <p className="text-3xl font-bold mt-1">{p.anthropometrics.bmi}</p>
                  <p className="text-sm font-medium text-orange-600 mt-2">Thừa cân</p>
                </CardContent>
              </Card>
           </div>
           
           <Card className="mt-6">
             <CardHeader>
               <CardTitle>Biểu đồ Cân nặng (6 tháng)</CardTitle>
             </CardHeader>
             <CardContent className="h-[300px]">
               <ResponsiveContainer width="100%" height="100%">
                 <LineChart data={weightData}>
                   <CartesianGrid strokeDasharray="3 3" vertical={false} />
                   <XAxis dataKey="name" axisLine={false} tickLine={false} />
                   <YAxis hide domain={['dataMin - 2', 'dataMax + 2']} />
                   <Tooltip />
                   <ReferenceLine y={80} stroke="green" strokeDasharray="3 3" label="Target" />
                   <Line type="monotone" dataKey="weight" stroke="#10b981" strokeWidth={3} dot={{r: 4}} />
                 </LineChart>
               </ResponsiveContainer>
             </CardContent>
           </Card>
        </TabsContent>

        <TabsContent value="sinh-hoa" activeValue={activeTab} className="space-y-6 pt-4">
           {/* Mỡ máu */}
           <div className="space-y-3">
              <h3 className="font-bold border-b pb-2 flex justify-between items-center">Mỡ máu <span className="text-xs text-slate-400 font-normal">Ngày XN: {p.biochemistry.lastTestDate}</span></h3>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                 {[
                   { label: 'Cholesterol', data: p.biochemistry.cholesterol, ref: '< 5.2' },
                   { label: 'LDL', data: p.biochemistry.ldl, ref: '< 3.4' },
                   { label: 'HDL', data: p.biochemistry.hdl, ref: '> 1.0' },
                   { label: 'Triglycerides', data: p.biochemistry.triglycerides, ref: '< 1.7' }
                 ].map(item => {
                   const config = biochemLevelConfig[item.data.level];
                   return (
                     <div key={item.label} className={`border rounded-xl p-4 flex flex-col items-center justify-center gap-1 ${config.bg} ${config.border}`}>
                        <p className={`text-sm font-semibold ${config.text}`}>{item.label} {config.label}</p>
                        <p className={`text-2xl font-bold ${config.text}`}>{item.data.value}</p>
                        <p className={`text-xs ${config.text} opacity-70`}>{item.data.unit} (Ref: {item.ref})</p>
                     </div>
                   )
                 })}
              </div>
           </div>

           {/* Đường huyết */}
           <div className="space-y-3">
              <h3 className="font-bold border-b pb-2">Đường huyết</h3>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                 {[
                   { label: 'Glucose', data: p.biochemistry.glucose },
                   { label: 'HbA1c', data: p.biochemistry.hba1c },
                 ].map(item => {
                   const config = biochemLevelConfig[item.data.level];
                   return (
                     <div key={item.label} className={`border rounded-xl p-4 flex flex-col items-center justify-center gap-1 ${config.bg} ${config.border}`}>
                        <p className={`text-sm font-semibold ${config.text}`}>{item.label} {config.label}</p>
                        <p className={`text-2xl font-bold ${config.text}`}>{item.data.value}</p>
                        <p className={`text-xs ${config.text} opacity-70`}>{item.data.unit}</p>
                     </div>
                   )
                 })}
              </div>
           </div>
        </TabsContent>

        <TabsContent value="lam-sang" activeValue={activeTab} className="space-y-4 pt-4">
           <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
             <h3 className="font-bold text-orange-800 mb-2">⚠ Gợi ý thiếu hụt vi chất (Auto-generated)</h3>
             <div className="flex gap-2 font-medium text-orange-700">
               {p.clinicalSigns.summaryIssues.length > 0 
                 ? p.clinicalSigns.summaryIssues.map((issue, i) => <span key={i} className="bg-white/50 px-2 py-1 rounded">{issue}</span>)
                 : <span>Không phát hiện dấu hiệu bất thường rõ rệt</span>}
             </div>
           </div>

           <div className="grid md:grid-cols-2 gap-4">
             <Card>
               <CardContent className="p-4 space-y-3">
                 <div className="flex justify-between items-center font-bold pb-2 border-b">
                   Tóc <span className="text-xs bg-slate-100 text-slate-600 px-2 rounded">Khám ngàу: {p.clinicalSigns.assessmentDate}</span>
                 </div>
                 <div className="flex items-center justify-between">
                   <span className="text-sm">Tình trạng:</span>
                   <select className="border rounded px-2 py-1 text-sm bg-white" defaultValue={p.clinicalSigns.hair.condition}>
                     <option value="normal">Bình thường</option>
                     <option value="mild">Bất thường nhẹ</option>
                     <option value="moderate">Bất thường TB</option>
                   </select>
                 </div>
                 <div className="space-y-1">
                   <p className="text-sm">Mô tả:</p>
                   <Input defaultValue={p.clinicalSigns.hair.description} />
                 </div>
               </CardContent>
             </Card>

             <Card>
               <CardContent className="p-4 space-y-3">
                 <div className="flex justify-between items-center font-bold pb-2 border-b">
                   Vóc dáng tổng quát
                 </div>
                 <div className="flex items-center justify-between">
                   <span className="text-sm">Phân loại:</span>
                   <select className="border rounded px-2 py-1 text-sm bg-white" defaultValue={p.clinicalSigns.bodyComposition.classification}>
                     <option>Khỏe mạnh</option>
                     <option>Thừa cân độ I</option>
                     <option>Suy dinh dưỡng</option>
                   </select>
                 </div>
                 <div className="space-y-1">
                   <p className="text-sm">Ghi chú thêm:</p>
                   <Input defaultValue={p.clinicalSigns.bodyComposition.notes} />
                 </div>
               </CardContent>
             </Card>
           </div>
        </TabsContent>

        <TabsContent value="khau-phan" activeValue={activeTab} className="space-y-6 pt-4">
           {/* Tổng quan */}
           <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
             <Card className="bg-slate-50 border-blue-200">
               <CardContent className="p-4 flex flex-col items-center">
                 <p className="text-sm font-medium text-slate-500">Calo Trung bình</p>
                 <p className="text-2xl font-bold mt-1">2,150 <span className="text-sm font-normal text-red-500">/ 1,800</span></p>
               </CardContent>
             </Card>
             <Card>
               <CardContent className="p-4 flex flex-col items-center">
                 <p className="text-sm font-medium text-slate-500">Protein (P)</p>
                 <p className="text-2xl font-bold mt-1 text-blue-600">85g <span className="text-sm font-normal text-slate-400">/ 90g</span></p>
               </CardContent>
             </Card>
             <Card>
               <CardContent className="p-4 flex flex-col items-center">
                 <p className="text-sm font-medium text-slate-500">Lipid (L)</p>
                 <p className="text-2xl font-bold mt-1 text-yellow-600">72g <span className="text-sm font-normal text-red-500">/ 55g</span></p>
               </CardContent>
             </Card>
             <Card>
               <CardContent className="p-4 flex flex-col items-center">
                 <p className="text-sm font-medium text-slate-500">Glucid (G)</p>
                 <p className="text-2xl font-bold mt-1 text-green-600">220g <span className="text-sm font-normal text-slate-400">/ 200g</span></p>
               </CardContent>
             </Card>
           </div>

           {/* Stacked Bar Tỉ lệ */}
           <Card>
             <CardHeader>
               <CardTitle className="text-base">TỶ LỆ P:L:G HIỆN TẠI (So với khuyến nghị)</CardTitle>
             </CardHeader>
             <CardContent className="space-y-2">
               <div className="flex h-6 rounded-full overflow-hidden w-full">
                 <div className="bg-blue-500 flex items-center justify-center text-white text-xs font-bold" style={{width:`${p.dietaryIntake.currentRatio.protein}%`}}>P {p.dietaryIntake.currentRatio.protein}%</div>
                 <div className="bg-yellow-500 flex items-center justify-center text-white text-xs font-bold text-black" style={{width:`${p.dietaryIntake.currentRatio.fat}%`}}>L {p.dietaryIntake.currentRatio.fat}%</div>
                 <div className="bg-green-500 flex items-center justify-center text-white text-xs font-bold" style={{width:`${p.dietaryIntake.currentRatio.carb}%`}}>G {p.dietaryIntake.currentRatio.carb}%</div>
               </div>
               <div className="flex h-2 rounded-full overflow-hidden w-full opacity-50">
                 <div className="bg-blue-500" style={{width:`${p.dietaryIntake.recommendedRatio.protein}%`}}></div>
                 <div className="bg-yellow-500" style={{width:`${p.dietaryIntake.recommendedRatio.fat}%`}}></div>
                 <div className="bg-green-500" style={{width:`${p.dietaryIntake.recommendedRatio.carb}%`}}></div>
               </div>
               <p className="text-sm text-slate-600 mt-2 font-medium bg-slate-100 p-2 rounded">→ Nhận xét: Protein thấp, Lipid cao hơn khuyến nghị</p>
             </CardContent>
           </Card>

           <div className="grid md:grid-cols-2 gap-6">
             <Card>
               <CardHeader><CardTitle className="text-sm">BIỂU ĐỒ CALO 30 NGÀY</CardTitle></CardHeader>
               <CardContent className="h-[250px]">
                 <ResponsiveContainer width="100%" height="100%">
                   <LineChart data={caloData}>
                     <CartesianGrid strokeDasharray="3 3" vertical={false} />
                     <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize:10}} interval={5} />
                     <YAxis hide domain={[1500, 'dataMax+200']} />
                     <Tooltip />
                     <ReferenceLine y={1800} stroke="green" strokeDasharray="3 3" />
                     <Line type="monotone" dataKey="calo" stroke="#16A34A" strokeWidth={2} dot={false} />
                   </LineChart>
                 </ResponsiveContainer>
               </CardContent>
             </Card>
             <Card>
               <CardHeader><CardTitle className="text-sm">BIỂU ĐỒ MACRO 7 NGÀY</CardTitle></CardHeader>
               <CardContent className="h-[250px]">
                 <ResponsiveContainer width="100%" height="100%">
                   <BarChart data={macroData}>
                     <CartesianGrid strokeDasharray="3 3" vertical={false} />
                     <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize:10}} />
                     <YAxis hide />
                     <Tooltip />
                     <Legend iconType="circle" wrapperStyle={{fontSize:12}} />
                     <Bar dataKey="P" stackId="a" fill="#3b82f6" />
                     <Bar dataKey="L" stackId="a" fill="#eab308" />
                     <Bar dataKey="G" stackId="a" fill="#22c55e" />
                   </BarChart>
                 </ResponsiveContainer>
               </CardContent>
             </Card>
           </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
