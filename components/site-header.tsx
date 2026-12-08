import { Heart } from 'lucide-react'

export function SiteHeader() {
  return <header className="header"><a href="#home" className="brand" aria-label="K Design home">k<span>♥</span>design<span className="brand-dot">.</span></a><nav aria-label="Main navigation"><a href="#collection">The collection</a><a href="#custom">Custom designs</a><a href="#how-it-works">Our story</a></nav><a href="#custom" className="header-cta">Let&apos;s create <Heart size={16} /></a></header>
}
