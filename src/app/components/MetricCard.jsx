export function MetricCard({title, value, caption}){
return (
<div className="rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.05] to-white/[0.02] p-4">
<div className="text-sm text-white/60">{title}</div>
<div className="mt-1 text-2xl font-semibold">{value}</div>
{caption && <div className="text-xs text-white/50 mt-1">{caption}</div>}
</div>
)
}