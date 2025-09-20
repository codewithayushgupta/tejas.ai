import './globals.css'


export const metadata = {
title: 'TEJAS — Multi‑Tenant AI',
description: 'Frontend‑only demo with dummy data',
}


export default function RootLayout({ children }) {
return (
<html lang="en">
<body className="min-h-screen bg-base-900">
<div className="pointer-events-none fixed inset-0 -z-10 bg-cyanGlow" />
{children}
</body>
</html>
)
}