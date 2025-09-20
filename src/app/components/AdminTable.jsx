'use client'
import { useState } from 'react'
import { useChatStore } from '@/app/stores/useChatStore'
import { EditAnswerModal } from './EditAnswerModal'

export function AdminTable(){
  const { qaRows, reembedAnswer } = useChatStore()
  const [editing, setEditing] = useState(null) // {id, question, answer}

  return (
    <>
      <div className="rounded-2xl border border-white/10 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-white/5">
            <tr>
              <th className="px-3 py-2 text-left font-medium text-white/70">Question</th>
              <th className="px-3 py-2 text-left font-medium text-white/70">Answer</th>
              <th className="px-3 py-2 text-left font-medium text-white/70" style={{width:180}}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {qaRows().map(row => (
              <tr key={row.id} className="border-t border-white/10">
                <td className="px-3 py-3 align-top">
                  <div className="text-white/90">{row.question}</div>
                  <div className="text-xs text-white/50 mt-1">Session: {row.sessionId}</div>
                </td>
                <td className="px-3 py-3 align-top">
                  <div className="text-white/80 whitespace-pre-wrap">{row.answer}</div>
                </td>
                <td className="px-3 py-3 align-top">
                  <div className="flex gap-2">
                    <button
                      onClick={()=>setEditing(row)}
                      className="rounded-lg border border-white/10 bg-white/5 px-3 py-1 hover:bg-white/10"
                    >Edit</button>
                    <button
                      onClick={()=>reembedAnswer(row.id)}
                      className="rounded-lg border border-cyan-400/40 bg-cyan-400/10 px-3 py-1 text-cyan-200 hover:bg-cyan-400/20"
                    >Re-embed</button>
                  </div>
                </td>
              </tr>
            ))}
            {qaRows().length === 0 && (
              <tr><td colSpan={3} className="px-3 py-6 text-center text-white/60">No Q&A yet.</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {editing && (
        <EditAnswerModal
          initial={editing}
          onClose={()=>setEditing(null)}
        />
      )}
    </>
  )
}
