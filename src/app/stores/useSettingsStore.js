'use client'
import { create } from 'zustand'


export const useSettingsStore = create((set)=>({
model: 'gpt-5',
temperature: 0.5,
topP: 1,
maxTokens: 2048,
persona: 'Helpful Assistant',
tools: { web:true, exec:false, vision:false },
setModel: (m)=> set({ model:m }),
setTemperature: (v)=> set({ temperature:v }),
setTopP: (v)=> set({ topP:v }),
setMaxTokens: (v)=> set({ maxTokens:v }),
setPersona: (p)=> set({ persona:p }),
toggleTool: (k)=> set(s=>({ tools: { ...s.tools, [k]: !s.tools[k] } }))
}))