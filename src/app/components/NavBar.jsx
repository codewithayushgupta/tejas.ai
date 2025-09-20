'use client'
import Link from 'next/link'
import { useParams } from 'next/navigation'


export function NavBar(){
const { orgId } = useParams() || {}
const base = orgId ? `/orgs/${orgId}` : '#'
return (
<nav className="sticky top-0 z-30 border-b border-white/10 bg-base-900/70 backdrop-blur">
<div className="mx-auto max-w-7xl px-4 py-3 flex items-center gap-6">
<div className="h-7 w-7 rounded-xl bg-gradient-to-br from-cyan-400 to-cyan-600 shadow-glow"/>
<Link className="text-sm text-white/80 hover:text-white" href={`${base}/dashboard`}>Dashboard</Link>
<Link className="text-sm text-white/80 hover:text-white" href={`${base}/chat`}>Chat</Link>
<Link className="text-sm text-white/80 hover:text-white" href={`${base}/datasets`}>Datasets</Link>
<Link className="text-sm text-white/80 hover:text-white" href={`${base}/admin`}>Admin</Link>
<Link className="text-sm text-white/80 hover:text-white" href={`${base}/settings`}>Settings</Link>
</div>
</nav>
)
}