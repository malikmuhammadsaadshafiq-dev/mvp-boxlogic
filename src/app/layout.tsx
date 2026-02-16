import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'BoxLogic | Inventory Management',
  description: 'Inventory management SaaS for subscription box businesses',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">{children}</body>
    </html>
  )
}