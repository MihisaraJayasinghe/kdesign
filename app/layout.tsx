import type { Metadata, Viewport } from 'next'
import { DM_Sans, Playfair_Display } from 'next/font/google'
import './globals.css'

const sans = DM_Sans({ subsets: ['latin'], variable: '--font-body' })
const display = Playfair_Display({ subsets: ['latin'], variable: '--font-display' })

export const metadata: Metadata = {
  title: 'K Design | Little bags, big personality',
  description: 'Discover hand-painted and custom little purses made with personality at K Design.',
}
export const viewport: Viewport = { themeColor: '#fdf8f8' }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className={`bg-background ${sans.variable} ${display.variable}`}><body className="font-sans antialiased">{children}</body></html>
}
