"use client"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"

export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50">
      <Card className="w-[400px]">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold text-primary">TheMeal Doctor</CardTitle>
          <p className="text-sm text-slate-500">Đăng nhập bằng tài khoản bác sĩ</p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">Email</label>
            <Input type="email" placeholder="doctor@themeal.vn" defaultValue="dr.tri@themeal.vn" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Mật khẩu</label>
            <Input type="password" placeholder="••••••••" defaultValue="password" />
          </div>
          <Link href="/dashboard" passHref legacyBehavior>
            <Button className="w-full">Đăng nhập</Button>
          </Link>
        </CardContent>
      </Card>
    </div>
  )
}
