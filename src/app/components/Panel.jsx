export function Panel({title, children}){
return (
<section className="rounded-2xl border border-white/10 bg-white/[0.06] p-4 shadow-[0_0_0_1px_rgba(255,255,255,0.04)_inset,0_20px_40px_-20px_rgba(0,0,0,0.6)]">
<h3 className="mb-3 text-sm font-semibold tracking-wide text-white/90">{title}</h3>
{children}
</section>
)
}