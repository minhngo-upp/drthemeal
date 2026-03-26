"use client"
import * as React from "react"
import { mockConversations, mockDoctor } from "@/lib/mock-data"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Search, Send, Phone, Video, Info } from "lucide-react"

export default function MessagesPage() {
  const [activeChat, setActiveChat] = React.useState(mockConversations[0])
  const [inputText, setInputText] = React.useState("")
  const [messages, setMessages] = React.useState([
    { id: 1, sender: "assistant", text: "Xin chào bác sĩ, bệnh nhân An đang có thắc mắc.", time: "08:00" },
    { id: 2, sender: "doctor", text: "Tôi đang xem, có gì gửi tôi nhé.", time: "08:10" },
    { id: 3, sender: "patient", text: "Bác sĩ ơi, phần thực đơn này em đổi lợn sang bò được không?", time: "08:15" },
  ])

  const sendMessage = () => {
    if(!inputText.trim()) return
    setMessages([...messages, { id: Date.now(), sender: "doctor", text: inputText, time: new Date().toLocaleTimeString('vi-VN', {hour: '2-digit', minute:'2-digit'}) }])
    setInputText("")
  }

  return (
    <div className="flex h-[calc(100vh-120px)] w-full max-w-6xl mx-auto rounded-xl border bg-white overflow-hidden shadow-sm">
      {/* Threads list */}
      <div className="w-80 border-r flex flex-col bg-slate-50">
        <div className="p-4 border-b">
           <h2 className="font-bold text-lg mb-4">Tin nhắn</h2>
           <div className="relative">
             <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
             <Input placeholder="Tìm kiếm..." className="pl-9 bg-white" />
           </div>
        </div>
        <div className="flex-1 overflow-y-auto">
           {mockConversations.map(c => (
             <div 
               key={c.id} 
               onClick={() => setActiveChat(c)}
               className={`flex items-start gap-3 p-4 cursor-pointer hover:bg-slate-100 border-b transition-colors ${activeChat.id === c.id ? 'bg-white border-l-4 border-l-primary' : ''}`}
             >
               <Avatar className="h-10 w-10 border border-slate-200">
                 <AvatarImage src={c.patient.avatarUrl} />
                 <AvatarFallback>{c.patient.fullName.substring(0,2)}</AvatarFallback>
               </Avatar>
               <div className="flex-1 min-w-0">
                 <div className="flex items-center justify-between">
                   <p className="font-semibold text-slate-900 truncate">{c.patient.fullName}</p>
                   <span className="text-xs text-slate-500 whitespace-nowrap ml-2">
                     {new Date(c.lastMessageAt).toLocaleTimeString('vi-VN', {hour:'2-digit', minute:'2-digit'})}
                   </span>
                 </div>
                 <p className={`text-sm mt-1 truncate ${c.unreadCount > 0 ? 'font-semibold text-slate-900' : 'text-slate-500'}`}>
                   {c.lastMessage}
                 </p>
               </div>
               {c.unreadCount > 0 && (
                 <div className="h-5 w-5 bg-primary text-white text-xs font-bold flex items-center justify-center rounded-full shrink-0">
                   {c.unreadCount}
                 </div>
               )}
             </div>
           ))}
        </div>
      </div>

      {/* Chat Window */}
      <div className="flex-1 flex flex-col bg-slate-50 border-l relative h-full pt-1">
        <div className="h-16 border-b flex items-center justify-between px-6 bg-white shrink-0">
           <div className="flex items-center gap-3">
             <Avatar className="h-10 w-10">
               <AvatarImage src={activeChat.patient.avatarUrl} />
               <AvatarFallback>{activeChat.patient.fullName.substring(0,2)}</AvatarFallback>
             </Avatar>
             <div>
               <p className="font-bold text-slate-900">{activeChat.patient.fullName}</p>
               <div className="flex items-center gap-1.5 mt-0.5 text-xs text-green-600 font-medium">
                 <span className="h-2 w-2 rounded-full bg-green-500"></span> Online
               </div>
             </div>
           </div>
           <div className="flex gap-2 text-slate-500">
             <Button variant="ghost" size="icon"><Phone size={20} /></Button>
             <Button variant="ghost" size="icon"><Video size={20} /></Button>
             <Button variant="ghost" size="icon"><Info size={20} /></Button>
           </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
           <div className="text-center">
             <span className="bg-slate-200 text-slate-600 text-xs font-semibold px-2 py-1 rounded-full uppercase">Hôm nay</span>
           </div>
           {messages.map((m) => {
             const isMe = m.sender === "doctor"
             return (
               <div key={m.id} className={`flex gap-3 ${isMe ? 'justify-end' : ''}`}>
                 {!isMe && (
                   <Avatar className="h-8 w-8 shrink-0">
                     <AvatarImage src={activeChat.patient.avatarUrl} />
                     <AvatarFallback>PA</AvatarFallback>
                   </Avatar>
                 )}
                 <div className={`max-w-[70%] ${isMe ? 'items-end flex flex-col' : ''}`}>
                   <div className={`p-3 rounded-2xl ${isMe ? 'bg-primary text-primary-foreground rounded-tr-none shadow-sm' : 'bg-white border rounded-tl-none shadow-sm'}`}>
                     <p className="text-sm">{m.text}</p>
                   </div>
                   <p className="text-xs text-slate-400 mt-1">{m.time}</p>
                 </div>
               </div>
             )
           })}
        </div>

        <div className="p-4 bg-white border-t shrink-0">
           <div className="flex gap-2">
             <Input 
               value={inputText}
               onChange={(e) => setInputText(e.target.value)}
               onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
               className="flex-1 bg-slate-50 border-transparent focus-visible:ring-1" 
               placeholder="Nhập tin nhắn..." 
             />
             <Button onClick={sendMessage} size="icon" className="shrink-0"><Send size={18} /></Button>
           </div>
        </div>
      </div>
    </div>
  )
}
