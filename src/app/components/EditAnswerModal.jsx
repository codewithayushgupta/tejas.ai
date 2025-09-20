'use client'
import { useState } from 'react'
import { useChatStore } from '@/app/stores/useChatStore'

export function EditAnswerModal({ initial, onClose }){
  const { updateAnswer, reembedAnswer } = useChatStore()
  const [value, setValue] = useState(initial.answer || '')

  const onSave = () => {
    updateAnswer(initial.id, value)
    reembedAnswer(initial.id) // save & re-embed in one go
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/60" onClick={onClose}/>
      <div className="relative w-full max-w-2xl rounded-2xl border border-white/10 bg-base-900 p-5">
        <h3 className="text-lg font-semibold">Edit Answer</h3>
        <div className="mt-3 text-sm text-white/70">Question</div>
        <div className="mt-1 rounded-lg border border-white/10 bg-white/5 p-3 text-sm">{initial.question}</div>
        <div className="mt-3 text-sm text-white/70">Answer</div>
        <textarea
          className="mt-1 min-h-[160px] w-full rounded-xl border border-white/10 bg-white/5 p-3 text-sm"
          value={value}
          onChange={(e)=>setValue(e.target.value)}
        />
        <div className="mt-4 flex justify-end gap-2">
          <button onClick={onClose} className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm hover:bg-white/10">Cancel</button>
          <button onClick={onSave} className="rounded-xl bg-cyan-400/90 px-4 py-2 text-sm font-medium text-black hover:bg-cyan-300">Save & Re-embed</button>
        </div>
      </div>
    </div>
  )
}
