'use client'
import { create } from 'zustand'
import { mockDb } from '@/app/lib/mockDb'


export const useTenantStore = create((set, get)=>({
orgs: mockDb.orgs,
currentOrg: undefined,
setOrg: (id) => set({ currentOrg: mockDb.orgs.find(o=>o.id===id) }),
getOrgById: (id) => mockDb.orgs.find(o=>o.id===id),
docsForCurrentOrg: () => {
const org = get().currentOrg; if(!org) return []
return mockDb.documents.filter(d=>d.orgId===org.id)
},
chatsForCurrentOrg: () => {
const org = get().currentOrg; if(!org) return []
return mockDb.chatSessions.filter(s=>s.orgId===org.id)
},
reindexDoc: (docId) => { alert(`Re‑embedding doc ${docId} for this tenant (mock)`) },
removeDoc: (docId) => { alert(`Remove doc ${docId} (mock)`) }
}))