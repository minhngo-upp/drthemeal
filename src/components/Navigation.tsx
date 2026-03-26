"use client"
import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { LayoutDashboard, CalendarDays, ClipboardList, Users, PhoneCall, RefreshCcw, MessageSquare, Settings, Bell, ChevronDown, Menu } from "lucide-react"
import { mockDoctor } from "@/lib/mock-data"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export default function Navigation({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const [isCollapsed, setIsCollapsed] = React.useState(false)

  // Omit navigation on login
  if (pathname === "/login") {
    return <>{children}</>
  }

  const navItems = [
    { name: "Trang chủ", href: "/dashboard", icon: LayoutDashboard },
    { name: "Lịch khám", href: "/schedule", icon: CalendarDays },
    { name: "Ca khám", href: "/cases", icon: ClipboardList },
    { name: "Bệnh nhân", href: "/patients", icon: Users },
    { name: "Follow-up", href: "/follow-up", icon: PhoneCall },
    { name: "Tái khám", href: "/revisit", icon: RefreshCcw },
    { name: "Tin nhắn", href: "/messages", icon: MessageSquare },
  ]

  return (
    <div className="flex h-screen w-full overflow-hidden bg-slate-50">
      {/* Sidebar */}
      <div
        className={`flex flex-col border-r bg-white transition-all duration-300 ${isCollapsed ? "w-16" : "w-60"}`}
      >
        <div className="flex h-14 items-center justify-between border-b px-4">
          {!isCollapsed && <span className="font-bold text-primary truncate">TheMeal Doctor</span>}
          <button onClick={() => setIsCollapsed(!isCollapsed)} className="p-1 hover:bg-slate-100 rounded">
            <Menu size={20} className="text-slate-500" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto py-4">
          <nav className="space-y-1 px-2">
            {navItems.map((item) => {
              const isActive = pathname.startsWith(item.href)
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                    isActive ? "bg-green-50 text-primary" : "text-slate-600 hover:bg-slate-100"
                  }`}
                  title={isCollapsed ? item.name : undefined}
                >
                  <item.icon size={20} />
                  {!isCollapsed && <span>{item.name}</span>}
                </Link>
              )
            })}
          </nav>
        </div>
        <div className="border-t p-2">
           <Link
              href="/settings"
              className={`flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                pathname.startsWith("/settings") ? "bg-green-50 text-primary" : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              <Settings size={20} />
              {!isCollapsed && <span>Cài đặt</span>}
          </Link>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Header */}
        <header className="flex h-14 items-center justify-between border-b bg-white px-6">
          <div className="flex-1"></div>
          <div className="flex items-center gap-4">
            <button className="relative p-2 text-slate-500 hover:text-slate-700">
              <Bell size={20} />
              <span className="absolute top-1.5 right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-orange-500 text-[10px] font-bold text-white">
                3
              </span>
            </button>
            <div className="flex items-center gap-2 border-l pl-4 cursor-pointer hover:bg-slate-50 p-1 rounded-md">
              <Avatar className="h-8 w-8">
                <AvatarImage src={mockDoctor.avatarUrl} />
                <AvatarFallback>DR</AvatarFallback>
              </Avatar>
              <span className="text-sm font-medium text-slate-700">BS. Trí</span>
              <ChevronDown size={16} className="text-slate-400" />
            </div>
          </div>
        </header>
        
        {/* Scrollable Main Content */}
        <main className="flex-1 overflow-y-auto p-6 bg-slate-50">
          {children}
        </main>
      </div>
    </div>
  )
}
