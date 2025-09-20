'use client'
import { Panel } from '@/app/components/Panel'
import { useSettingsStore } from '@/app/stores/useSettingsStore'


function Range({label, value, onChange, min=0, max=1, step=0.01}){
return (
<label className="block">
<div className="mb-1 flex items-center justify-between text-sm text-cyan-100/80">
<span>{label}</span>
<span className="tabular-nums text-white/70">{typeof value==='number'? value.toFixed(2): value}</span>
</div>
<input type="range" min={min} max={max} step={step} value={value} onChange={e=>onChange(parseFloat(e.target.value))} className="w-full accent-cyan-400"/>
</label>
)
}


function Tool({name, checked, onChange}){
return (
<div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 p-3 mb-2">
<div className="text-sm">{name}</div>
<button onClick={onChange} className={`h-6 w-11 rounded-full ${checked?'bg-cyan-400/80':'bg-white/10'}`}>
<span className={`block h-5 w-5 rounded-full bg-white shadow transform transition-transform ${checked?'translate-x-5':'translate-x-1'}`}/>
</button>
</div>
)
}


export default function Settings(){
const { model, setModel, temperature, setTemperature, topP, setTopP, maxTokens, setMaxTokens, persona, setPersona, tools, toggleTool } = useSettingsStore()


return (
<main className="space-y-6 pb-10">
<Panel title="Model & Sampling">
<label className="block text-sm text-cyan-100/80">
<span className="mb-2 block">Model</span>
<select value={model} onChange={e=>setModel(e.target.value)} className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2">
<option value="gpt-5">GPT‑5 (Turbo)</option>
<option value="mixtral-8x22b">Mixtral 8x22B</option>
<option value="llama-405b">Llama 4‑0 5B</option>
</select>
</label>
<Range label="Temperature" value={temperature} onChange={setTemperature} />
<Range label="Top‑p" value={topP} onChange={setTopP} />
<Range label="Max Tokens" value={maxTokens} onChange={setMaxTokens} min={256} max={32768} step={256} />
</Panel>


<Panel title="Persona & System Prompt">
<div className="flex gap-2 flex-wrap mb-3 text-xs">
{['Helpful Assistant','Analyst','Legal'].map(p => (
<button key={p} onClick={()=>setPersona(p)} className={`rounded-full border px-3 py-1 ${persona===p? 'border-cyan-400/80 bg-cyan-400/10':'border-white/10 hover:border-white/20'}`}>{p}</button>
))}
</div>
<textarea className="min-h-[120px] w-full rounded-xl border border-white/10 bg-white/5 p-3 text-sm" placeholder="You are a concise, helpful assistant."/>
</Panel>


<Panel title="Tools">
<Tool name="Web Search" checked={tools.web} onChange={()=>toggleTool('web')} />
<Tool name="Code Exec" checked={tools.exec} onChange={()=>toggleTool('exec')} />
<Tool name="Vision" checked={tools.vision} onChange={()=>toggleTool('vision')} />
</Panel>
</main>
)
}