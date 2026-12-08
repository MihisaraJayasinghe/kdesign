import { ArrowDownRight, ArrowRight, Heart, Paintbrush, Sparkles } from 'lucide-react'
import { cms } from '@/lib/cms'
import { SiteHeader } from '@/components/site-header'

export default async function Page() {
  const designs = (await cms.getEntries('designs')).filter((entry) => entry.data.published)

  return (
    <main>
      <div className="announcement">A LITTLE BAG. A LOT OF PERSONALITY. <span>✳</span> MADE FOR YOUR EVERY DAY</div>
      <SiteHeader />
      <section className="hero" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><Sparkles size={15} /> YOUR NEW FAVORITE LITTLE THING</div>
          <h1>Made to carry<br /><em>your magic.</em></h1>
          <p>Little purses, big personality. Discover hand-painted designs and everyday favorites made to be so you.</p>
          <div className="hero-actions"><a className="button button-primary" href="#collection">Explore the collection <ArrowRight size={18} /></a><a className="text-link" href="#custom">Make it yours <ArrowDownRight size={17} /></a></div>
          <div className="hero-note"><div className="note-hearts"><Heart size={18} fill="currentColor" /><Heart size={14} fill="currentColor" /></div><span>For the little things<br /><strong>and the big moments.</strong></span></div>
        </div>
        <div className="hero-visual"><img src="/purse-hero.png" alt="Pink hand-painted purse with cherries and flowers" /><div className="round-stamp"><span>MADE WITH</span><Heart size={28} fill="currentColor" /><span>LOTS OF LOVE</span></div><span className="hero-caption">A LITTLE SOMETHING SPECIAL <Sparkles size={14} /></span></div>
      </section>
      <div className="ticker" aria-label="Hand-painted, made personal, carried everywhere"><span>HAND-PAINTED DETAILS</span><Sparkles size={15} /><span>MADE PERSONAL</span><Sparkles size={15} /><span>CARRY THE HAPPY</span><Sparkles size={15} /><span>YOUR EVERYDAY PLUS ONE</span><Sparkles size={15} /></div>
      <section className="collection section-wrap" id="collection">
        <div className="section-top"><div><div className="eyebrow"><span className="tiny-heart">♥</span> THE K DESIGN EDIT</div><h2>Little bags, <em>big love.</em></h2><p>A little peek at the styles we love. Which one feels like you?</p></div><a href="#custom" className="text-link collection-link">Dream up your own <ArrowRight size={17} /></a></div>
        <div className="products">{designs.map(({slug, data}) => <article className="product" key={slug}><div className="product-image"><img src={data.image} alt={data.imageAlt} /><span className="product-tag">{data.tag}</span><Heart className="product-heart" size={19} /></div><div className="product-info"><div><h3>{data.title}</h3><p>{data.description}</p></div><span className="product-arrow"><ArrowUpRightIcon /></span></div></article>)}</div>
        <p className="sample-note">Design inspiration shown. Ask about available styles and in-person arrangements.</p>
      </section>
      <section className="custom section-wrap" id="custom"><div className="custom-icon"><Paintbrush size={30} /></div><div><div className="eyebrow">A LITTLE MORE YOU</div><h2>Have a cute idea? <em>Let&apos;s make it real.</em></h2><p>Favorite colors, tiny flowers, initials, or something totally your own. Bring your idea and we&apos;ll make it personal.</p></div><a className="button button-light" href="#how-it-works">How it works <ArrowRight size={18} /></a></section>
      <section className="how section-wrap" id="how-it-works"><div><div className="eyebrow"><Sparkles size={15} /> THE SWEET & SIMPLE WAY</div><h2>Your idea, <em>your bag.</em></h2></div><div className="how-steps"><div><span>01</span><h3>Pick your favorite</h3><p>Find a design you love or imagine something new.</p></div><div><span>02</span><h3>Make it personal</h3><p>Share your colors, details, and all the little things.</p></div><div><span>03</span><h3>Meet your new bag</h3><p>Arrange your order and payment in person.</p></div></div></section>
      <footer className="footer"><div><a className="brand" href="#home">k<span>♥</span>design<span className="brand-dot">.</span></a><p>Little things made with a lot of love.</p></div><div><strong>LET&apos;S KEEP IT CUTE</strong><p>Contact details coming soon.</p></div><div className="footer-end">© K DESIGN <span>MADE WITH LOVE, ALWAYS</span></div></footer>
    </main>
  )
}

function ArrowUpRightIcon() { return <ArrowRight size={18} className="arrow-diagonal" /> }
