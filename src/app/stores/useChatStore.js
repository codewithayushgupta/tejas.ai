'use client'
import { create } from 'zustand'

// helper to make simple IDs
const id = () => Math.random().toString(36).slice(2, 9)

export const useChatStore = create((set, get)=>({
  // seed a session with message IDs so admin can edit/re-embed
  messages: [
    { id: id(), sessionId: 's1', role:'user',      content:'Summarize our HR policy in 5 bullets.'},
    { id: id(), sessionId: 's1', role:'assistant', content:'• Leave structure...\n• Remote work...\n• Code of conduct...\n• Benefits...\n• Grievance process...' },
  ],

  addUserMessage: (c)=> set(s=>({
    messages: [...s.messages, { id: id(), sessionId: 's1', role:'user', content:c }]
  })),

  addAssistantMessage: (c)=> set(s=>({
    messages: [...s.messages, { id: id(), sessionId: 's1', role:'assistant', content:c }]
  })),

  // Build rows for the admin table: pair each user question with its next assistant answer
  qaRows: () => {
    const msgs = get().messages
    const rows = []
    for (let i = 0; i < msgs.length; i++){
      const m = msgs[i]
      if (m.role === 'user'){
        const next = msgs.slice(i+1).find(x => x.role === 'assistant' && x.sessionId === m.sessionId)
        if (next){
          rows.push({
            id: next.id,                 // use the assistant message id as row id (we edit the answer)
            sessionId: m.sessionId,
            question: m.content,
            answer: next.content,
          })
        }
      }
    }
    return rows
  },

  // Update the assistant answer text in-place
  updateAnswer: (answerId, newContent) => set(s=>({
    messages: s.messages.map(m => m.id === answerId ? { ...m, content: newContent } : m)
  })),

  // UI trigger to re-embed; wire this to your backend ingestion endpoint later
  reembedAnswer: (answerId) => {
    const row = get().qaRows().find(r => r.id === answerId)
    if (!row) return
    // Replace this alert with an API call to your re-embedding endpoint.
    alert('Re-embedding updated answer for this organization.')
  },
}))
