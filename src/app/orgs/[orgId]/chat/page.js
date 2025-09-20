'use client'
import { ChatWindow } from '@/app/components/ChatWindow'
import { Panel } from '@/app/components/Panel'


export default function ChatPage(){
return (
<main className="space-y-6 pb-10">
<Panel title="Assistant (Preview)">
<ChatWindow />
</Panel>
</main>
)
}