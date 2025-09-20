'use client'
import Link from 'next/link'
import { HomeNav } from '@/app/components/HomeNav'

export default function Home(){
  return (
    <main>
      <HomeNav />
      <section className="mx-auto max-w-7xl px-4 py-16">
        <div className="max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            TEJAS — Build Your Organization’s Private AI
          </h1>
          <p className="mt-4 text-white/70">
            Multi-tenant AI with per-company document indexing, retrieval, and an admin console to manage chat, documents, and model settings.
          </p>
          <div className="mt-6 flex gap-3">
            <Link href="/auth/signup" className="rounded-xl bg-cyan-400/90 px-5 py-3 text-black font-medium hover:bg-cyan-300">Get Started</Link>
            <Link href="/auth/login" className="rounded-xl border border-white/15 bg-white/5 px-5 py-3 hover:bg-white/10">Sign In</Link>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {t:'Upload & Index',d:'Add PDFs, DOCX, or text — index and search across your company’s knowledge.'},
            {t:'Ask with Sources',d:'Chat answers include cited passages and document references.'},
            {t:'Tenant Isolation',d:'Each organization has its own vector store and access controls.'},
          ].map((c,i)=> (
            <div key={i} className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <div className="text-lg font-semibold">{c.t}</div>
              <div className="text-sm text-white/70 mt-1">{c.d}</div>
            </div>
          ))}
        </div>

        {/* Pricing */}
        <div className="mt-14">
          <h2 className="text-2xl font-semibold">Simple Pricing</h2>
          <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <div className="text-lg font-semibold">Starter</div>
              <div className="mt-2 text-3xl font-bold">₹999<span className="text-base font-medium text-white/70">/mo</span></div>
              <ul className="mt-3 text-sm text-white/70 space-y-1">
                <li>• 3 users</li>
                <li>• 2,000 document pages</li>
                <li>• Basic chat & citations</li>
              </ul>
              <Link href="/auth/signup" className="mt-4 inline-block rounded-xl bg-cyan-400/90 px-4 py-2 text-black font-medium hover:bg-cyan-300">Choose Starter</Link>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <div className="text-lg font-semibold">Growth</div>
              <div className="mt-2 text-3xl font-bold">₹2,999<span className="text-base font-medium text-white/70">/mo</span></div>
              <ul className="mt-3 text-sm text-white/70 space-y-1">
                <li>• 15 users</li>
                <li>• 10,000 document pages</li>
                <li>• Advanced settings & tools</li>
              </ul>
              <Link href="/auth/signup" className="mt-4 inline-block rounded-xl bg-cyan-400/90 px-4 py-2 text-black font-medium hover:bg-cyan-300">Choose Growth</Link>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <div className="text-lg font-semibold">Business</div>
              <div className="mt-2 text-3xl font-bold">₹7,999<span className="text-base font-medium text-white/70">/mo</span></div>
              <ul className="mt-3 text-sm text-white/70 space-y-1">
                <li>• 50 users</li>
                <li>• 40,000 document pages</li>
                <li>• Priority support & SSO</li>
              </ul>
              <Link href="/auth/signup" className="mt-4 inline-block rounded-xl bg-cyan-400/90 px-4 py-2 text-black font-medium hover:bg-cyan-300">Choose Business</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
