'use client'
import { useState } from 'react'
import { useChatStore } from '@/app/stores/useChatStore'
import { useSettingsStore } from '@/app/stores/useSettingsStore'

export function ChatWindow(){
  const { model, temperature, maxTokens } = useSettingsStore()
  const { messages, addUserMessage, addAssistantMessage } = useChatStore()
  const [input, setInput] = useState('')

  const submit = () => {
    if(!input.trim()) return
    addUserMessage(input.trim())
    // temporary assistant response; replace with stream from backend later
    addAssistantMessage("Here's an answer based on your current settings.")
    setInput('')
  }

  return (
    <div className="space-y-3">
      <div className="text-xs text-white/50">Model: {model} • Temp {Number(temperature).toFixed(2)} • Max {maxTokens}</div>
      <div className="rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-white/[0.02] p-4 max-h-[480px] overflow-auto">
        {messages.map((m,i)=>(
          <div key={i} className="mb-3">
            <div className={`inline-block max-w-[90%] rounded-2xl px-3 py-2 text-sm ${m.role==='user'?'bg-white/10':'bg-cyan-400/10 text-white/90'}`}>{m.content}</div>
          </div>
        ))}
      </div>
      <div className="flex items-center gap-2">
        <input value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>e.key==='Enter' && submit()} placeholder="Ask something…" className="flex-1 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm"/>
        <button onClick={submit} className="rounded-xl bg-cyan-400/90 px-4 py-2 text-sm font-medium text-black hover:bg-cyan-300">Send</button>
      </div>
    </div>
  )
}
