"use client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { mockCases, mockConversations, statusConfig, Doctor, mockDoctor } from "@/lib/mock-data"
import { ClipboardList, PhoneCall, RefreshCcw, MessageSquare, ChevronRight } from "lucide-react"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"

export default function DashboardPage() {
  const todayStr = "26/03/2026"
  
  // Logic
  const todayCases = mockCases.filter(c => c.appointmentDate.startsWith("2026-03-26"))
  const followUps = mockCases.filter(c => c.status === "follow_up_needed")
  const revisits = mockCases.filter(c => c.status === "revisit_due")
  const unreadMsg = mockConversations.filter(c => c.unreadCount > 0).length

  // Action Queue (combined F/U + revisits)
  const actionQueue = [...followUps, ...revisits].sort((a, b) => {
    // Basic sorting mock
    return (a.id > b.id) ? 1 : -1
  })

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-900">
          Chào buổi sáng, {mockDoctor.fullName.split(" ")[1]} 👋
        </h1>
        <p className="text-slate-500 font-medium">{todayStr}</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: "Ca hôm nay", value: todayCases.length, icon: ClipboardList, color: "text-blue-600", bg: "bg-blue-100", href: "/cases" },
          { label: "Cần F/U", value: followUps.length, icon: PhoneCall, color: "text-orange-600", bg: "bg-orange-100", href: "/follow-up" },
          { label: "Tái khám đến hạn", value: revisits.length, icon: RefreshCcw, color: "text-purple-600", bg: "bg-purple-100", href: "/revisit" },
          { label: "Tin nhắn chưa đọc", value: unreadMsg, icon: MessageSquare, color: "text-green-600", bg: "bg-green-100", href: "/messages" }
        ].map((stat, i) => (
          <Link href={stat.href} key={i}>
            <Card className="hover:shadow-md transition-shadow cursor-pointer">
              <CardContent className="p-6 flex items-center gap-4">
                <div className={`p-3 rounded-full ${stat.bg} ${stat.color}`}>
                  <stat.icon size={24} />
                </div>
                <div>
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <p className="text-sm font-medium text-slate-500">{stat.label}</p>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Today's Schedule */}
        <Card>
          <CardHeader className="border-b bg-slate-50">
            <CardTitle className="text-lg">LỊCH KHÁM HÔM NAY</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y">
              {todayCases.map((c) => (
                <Link href={`/cases/${c.id}`} key={c.id} className="block hover:bg-slate-50 p-4 transition-colors">
                  <div className="flex items-start gap-4">
                    <div className="w-16 font-bold text-slate-700">
                      {new Date(c.appointmentDate).toLocaleTimeString("vi-VN", { hour: '2-digit', minute: '2-digit' })}
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-slate-900">{c.patient.fullName}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-sm text-slate-500">
                          {c.appointmentType === "first_visit" ? "Khám lần đầu" : "Tái khám"}
                        </span>
                        <div className={`w-2 h-2 rounded-full ${statusConfig[c.status].bg.replace('bg-', 'bg-').replace('-100', '-500')}`} />
                      </div>
                    </div>
                    <ChevronRight size={20} className="text-slate-400" />
                  </div>
                </Link>
              ))}
              {todayCases.length === 0 && <p className="p-4 text-slate-500 text-center">Không có lịch khám hôm nay</p>}
            </div>
          </CardContent>
        </Card>

        {/* Action Queue */}
        <Card>
          <CardHeader className="border-b bg-slate-50">
            <CardTitle className="text-lg">CẦN XỬ LÝ</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y">
              {actionQueue.map((c) => (
                <Link href={`/cases/${c.id}`} key={c.id} className="block hover:bg-slate-50 p-4 transition-colors">
                  <div className="flex items-start gap-4">
                    <div className="mt-1">
                      {c.status === "follow_up_needed" ? (
                        <PhoneCall size={18} className="text-orange-500" />
                      ) : (
                        <RefreshCcw size={18} className="text-purple-500" />
                      )}
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-slate-900">{c.patient.fullName}</p>
                      <p className="text-sm text-slate-600 mt-1 line-clamp-1">
                        {c.status === "follow_up_needed" ? c.followUpNote : "Tái khám quá hạn / đến hạn"}
                      </p>
                    </div>
                    <Badge variant="outline" className={statusConfig[c.status].text + " " + statusConfig[c.status].bg}>
                      {statusConfig[c.status].label}
                    </Badge>
                  </div>
                </Link>
              ))}
              {actionQueue.length === 0 && <p className="p-4 text-slate-500 text-center">Không có việc cần xử lý</p>}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
