'use client'
import { create } from 'zustand'

export const useAuthStore = create((set)=>({
  user: null,
  login: (u)=> set({ user: u }),
  signup: (u)=> set({ user: u }),
  logout: ()=> set({ user: null })
}))
