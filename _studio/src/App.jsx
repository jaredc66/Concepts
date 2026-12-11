import { useEffect, useMemo, useRef, useState } from 'react'
import { motion, AnimatePresence, useScroll, useTransform, useReducedMotion } from 'motion/react'
import Lenis from 'lenis'
import { Phone, MapPin, Clock, Search, ArrowRight, Navigation, Check, Star, ShoppingBag, Mail } from 'lucide-react'

const ease = [0.16, 1, 0.3, 1]
const img = (p) => `./img/${p}`

/* ---------- social icons (drawn, one stroke family) ---------- */
function SocialIcon({ kind, className = 'size-[18px]' }) {
  const common = { className, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true }
  if (kind === 'facebook') return <svg {...common}><path d="M14 8h2.5V4.5H14c-2.2 0-3.5 1.5-3.5 3.7V10H8v3.5h2.5V20H14v-6.5h2.5L17 10h-3V8.6c0-.4.2-.6.6-.6Z" /></svg>
  if (kind === 'instagram') return <svg {...common}><rect x="4" y="4" width="16" height="16" rx="4.5" /><circle cx="12" cy="12" r="3.6" /><circle cx="16.9" cy="7.1" r=".6" fill="currentColor" /></svg>
  if (kind === 'x') return <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M17.8 3.5h3l-6.6 7.5 7.8 9.5h-6.1l-4.8-5.8-5.5 5.8H2.6l7-7.9L2.1 3.5h6.2l4.3 5.3 5.2-5.3Zm-1 15.3h1.7L7.4 5.1H5.6l11.2 13.7Z" /></svg>
  if (kind === 'youtube') return <svg {...common}><rect x="3" y="6" width="18" height="12" rx="3.5" /><path d="M10.5 9.5v5l4-2.5-4-2.5Z" fill="currentColor" /></svg>
  if (kind === 'tiktok') return <svg {...common}><path d="M14 4v10.5a3.5 3.5 0 1 1-3.5-3.5M14 4c.4 2.3 2 3.8 4.5 4" /></svg>
  if (kind === 'order') return <ShoppingBag className={className} strokeWidth={1.7} />
  return <Star className={className} strokeWidth={1.7} />
}

function useLenis() {
  const reduce = useReducedMotion()
  useEffect(() => {
    if (reduce) return
    const lenis = new Lenis({ duration: 1.1, smoothWheel: true })
    let id
    const raf = (t) => { lenis.raf(t); id = requestAnimationFrame(raf) }
    id = requestAnimationFrame(raf)
    const onClick = (e) => {
      const a = e.target.closest('a[href^="#"]')
      if (!a) return
      const el = document.querySelector(a.getAttribute('href'))
      if (el) { e.preventDefault(); lenis.scrollTo(el, { offset: -64 }) }
    }
    document.addEventListener('click', onClick)
    return () => { cancelAnimationFrame(id); lenis.destroy(); document.removeEventListener('click', onClick) }
  }, [reduce])
}

function Reveal({ children, delay = 0, className = '' }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-10% 0px' }} transition={{ duration: 0.8, ease, delay }}>
      {children}
    </motion.div>
  )
}

function Btn({ href, children, variant = 'brand', className = '', ...rest }) {
  const styles = {
    brand: 'bg-brand text-on-brand hover:bg-brand-deep',
    light: 'bg-white text-ink hover:bg-paper-2',
    ghostLight: 'border border-white/60 text-white hover:bg-white/10',
    ghost: 'border border-rule text-ink hover:border-ink/40 bg-transparent',
  }
  return (
    <a href={href} className={`inline-flex items-center justify-center gap-2 rounded-md px-5 py-3 text-[15px] font-semibold transition-colors duration-200 ${styles[variant]} ${className}`} {...rest}>
      {children}
    </a>
  )
}

/* ---------- nav ---------- */
function Nav({ site }) {
  const [solid, setSolid] = useState(false)
  useEffect(() => {
    const on = () => setSolid(window.scrollY > window.innerHeight * 0.6)
    on(); window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <header className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${solid ? 'bg-paper/95 text-ink shadow-[0_1px_0_var(--c-rule)] backdrop-blur' : 'text-white'}`}>
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-5 sm:px-8">
        <a href="#top" className={`display text-[21px] sm:text-[23px] ${solid ? '' : 'hero-shadow-sm'}`}>{site.shortName || site.name}</a>
        <nav className="flex items-center gap-1 sm:gap-6 text-[14px] font-medium">
          <a href="#menu" className={`hidden sm:inline ${solid ? '' : 'hero-shadow-sm'} hover:underline`}>{site.nav?.menu || 'Menu'}</a>
          <a href="#order" className={`hidden sm:inline ${solid ? '' : 'hero-shadow-sm'} hover:underline`}>{site.nav?.order || 'Parties'}</a>
          <a href="#visit" className={`hidden sm:inline ${solid ? '' : 'hero-shadow-sm'} hover:underline`}>Visit</a>
          <a href={`tel:${site.tel}`} className={`inline-flex items-center gap-2 rounded-md px-3 py-2 tnum ${solid ? 'border border-rule' : 'border border-white/60 bg-black/15'}`}>
            <Phone className="size-4" strokeWidth={1.8} /><span className="hidden sm:inline">{site.phone}</span><span className="sm:hidden">Call</span>
          </a>
        </nav>
      </div>
    </header>
  )
}

/* ---------- hero ---------- */
function Hero({ site }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const scale = useTransform(scrollYProgress, [0, 1], [1.04, 1.16])
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '8%'])
  const h = site.hero
  return (
    <section id="top" ref={ref} className="relative isolate flex min-h-[92svh] items-end overflow-hidden bg-night text-white">
      <motion.img src={img(h.photo)} alt={h.alt} style={{ scale, y, objectPosition: h.position || 'center' }} className="absolute inset-0 -z-10 h-full w-full object-cover" fetchPriority="high" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(0,0,0,.38)_0%,rgba(0,0,0,0)_28%,rgba(0,0,0,.05)_50%,rgba(0,0,0,.66)_100%)]" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(0,0,0,.42)_0%,rgba(0,0,0,.12)_55%,rgba(0,0,0,0)_100%)]" />
      <div className="mx-auto w-full max-w-[1200px] px-5 pb-24 pt-32 sm:px-8 sm:pb-20">
        <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, ease }} className={`display hero-shadow max-w-[13ch] ${h.size || 'text-[clamp(3.2rem,9vw,7rem)]'}`}>
          {site.name}
        </motion.h1>
        <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease, delay: 0.15 }} className="hero-shadow-sm mt-5 max-w-[40ch] text-[18px] leading-relaxed sm:text-[20px]">
          {h.tagline}
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease, delay: 0.3 }} className="mt-8 flex flex-wrap gap-3">
          <Btn href="#menu" variant="light">See the menu <ArrowRight className="size-[18px]" /></Btn>
          {h.secondary && <Btn href={h.secondary.href} variant="ghostLight">{h.secondary.label}</Btn>}
        </motion.div>
        {h.facts && (
          <motion.ul initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.5 }} className="hero-shadow-sm mt-9 flex flex-wrap gap-x-7 gap-y-2 text-[14px] text-white/90">
            {h.facts.map((f) => <li key={f} className="flex items-center gap-2"><span className="size-1.5 rounded-full bg-accent" />{f}</li>)}
          </motion.ul>
        )}
      </div>
    </section>
  )
}

/* ---------- story with clip reveal (the one authored moment) ---------- */
function Story({ site }) {
  const s = site.story
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] })
  const clip = useTransform(scrollYProgress, [0, 1], ['inset(18% 14% 18% 14% round 6px)', 'inset(0% 0% 0% 0% round 6px)'])
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.08, 1])
  return (
    <section className="bg-paper">
      <div className="mx-auto grid max-w-[1200px] items-center gap-12 px-5 py-24 sm:px-8 md:grid-cols-[1.05fr_1fr] md:gap-16 md:py-32">
        <Reveal>
          <h2 className="display text-[clamp(2.4rem,5vw,3.8rem)] max-w-[16ch]">{s.title}</h2>
          <div className="mt-7 space-y-4 text-[17px] leading-[1.7] text-ink-soft max-w-[60ch]">
            {s.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Btn href="#menu">See the menu</Btn>
            <Btn href="#visit" variant="ghost">Hours and directions</Btn>
          </div>
        </Reveal>
        <div ref={ref} className="relative">
          <motion.div style={{ clipPath: clip }} className={`overflow-hidden ${s.photo.aspect || 'aspect-[4/5]'}`}>
            <motion.img src={img(s.photo.src)} alt={s.photo.alt} style={{ scale: imgScale, objectPosition: s.photo.position || 'center' }} className="h-full w-full object-cover" loading="lazy" />
          </motion.div>
          {s.photo.caption && <p className="mt-3 text-[13px] text-ink-soft">{s.photo.caption}</p>}
        </div>
      </div>
    </section>
  )
}

/* ---------- menu ---------- */
function MenuItem({ it }) {
  return (
    <li className="group border-b border-white/10 py-4">
      <div className="flex items-baseline gap-3">
        <span className="text-[17px] font-semibold text-night-ink">{it.name}</span>
        {it.tag && <span className="rounded-sm bg-accent/20 px-1.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-accent">{it.tag}</span>}
        {it.price && <><span className="mx-1 flex-1 translate-y-[-4px] border-b border-dotted border-white/20" /><span className="tnum whitespace-nowrap text-[15px] font-semibold text-night-ink">{it.price}</span></>}
      </div>
      {it.desc && <p className="mt-1 max-w-[52ch] text-[14.5px] leading-relaxed text-night-soft">{it.desc}</p>}
    </li>
  )
}

function Menu({ site }) {
  const m = site.menu
  const [tab, setTab] = useState(m.tabs[0].id)
  const [q, setQ] = useState('')
  const query = q.trim().toLowerCase()
  const results = useMemo(() => {
    if (!query) return null
    const out = []
    m.tabs.forEach((t) => t.sections.forEach((s) => s.items.forEach((it) => {
      if ((it.name + ' ' + (it.desc || '') + ' ' + s.title).toLowerCase().includes(query)) out.push({ ...it, where: `${t.label} · ${s.title}` })
    })))
    return out
  }, [query, m])
  const active = m.tabs.find((t) => t.id === tab)
  return (
    <section id="menu" className="scroll-mt-16 bg-night text-night-ink">
      <div className="mx-auto max-w-[1200px] px-5 py-24 sm:px-8 md:py-28">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <h2 className="display text-[clamp(2.8rem,6vw,4.6rem)]">{m.title || 'The menu'}</h2>
            <p className="mt-4 max-w-[52ch] text-[17px] leading-relaxed text-night-soft">{m.intro}</p>
          </Reveal>
          <label className="relative block w-full md:w-[340px]">
            <span className="sr-only">Search the menu</span>
            <Search className="pointer-events-none absolute left-3.5 top-1/2 size-[18px] -translate-y-1/2 text-night-soft" strokeWidth={1.8} />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={m.searchHint || 'Search the menu'} className="w-full rounded-md border border-white/20 bg-white/5 py-3 pl-11 pr-4 text-[15px] text-night-ink placeholder:text-night-soft focus:border-accent focus:outline-none" />
          </label>
        </div>

        {!results && (
          <div className="no-scrollbar -mx-5 mt-10 flex gap-1 overflow-x-auto border-b border-white/15 px-5 sm:mx-0 sm:px-0" role="tablist">
            {m.tabs.map((t) => (
              <button key={t.id} role="tab" aria-selected={tab === t.id} onClick={() => setTab(t.id)} className={`relative whitespace-nowrap px-4 py-3 text-[15px] font-semibold transition-colors ${tab === t.id ? 'text-night-ink' : 'text-night-soft hover:text-night-ink'}`}>
                {t.label}
                {tab === t.id && <motion.span layoutId="tabline" className="absolute inset-x-3 -bottom-px h-[2px] bg-accent" />}
              </button>
            ))}
          </div>
        )}

        <AnimatePresence mode="wait">
          {results ? (
            <motion.div key="results" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mt-10">
              <p className="text-[14px] text-night-soft">{results.length} {results.length === 1 ? 'match' : 'matches'} for “{q}”</p>
              <ul className="mt-2 grid gap-x-14 md:grid-cols-2">
                {results.map((it, i) => <div key={i}><MenuItem it={{ ...it, desc: it.desc ? `${it.desc} · ${it.where}` : it.where }} /></div>)}
              </ul>
            </motion.div>
          ) : (
            <motion.div key={tab} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.35, ease }} className="mt-10 space-y-14">
              {active.sections.map((s) => (
                <div key={s.title}>
                  <h3 className="display text-[30px]">{s.title}</h3>
                  {s.note && <p className="mt-1 text-[14.5px] text-night-soft">{s.note}</p>}
                  <ul className="mt-3 grid gap-x-14 md:grid-cols-2">{s.items.map((it) => <MenuItem key={it.name} it={it} />)}</ul>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-14 flex flex-col gap-5 border-t border-white/15 pt-8 md:flex-row md:items-center md:justify-between">
          <p className="max-w-[60ch] text-[14px] leading-relaxed text-night-soft">{m.footnote}</p>
          <div className="flex flex-wrap gap-3">
            {m.cta && <Btn href={m.cta.href} variant="light">{m.cta.label}</Btn>}
            <Btn href={`tel:${site.tel}`} variant="ghostLight"><Phone className="size-4" />Call {site.phone}</Btn>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------- gallery row ---------- */
function Gallery({ site }) {
  const g = site.gallery
  if (!g) return null
  return (
    <section className="bg-paper-2">
      <div className="mx-auto max-w-[1200px] px-5 pt-24 sm:px-8 md:pt-28">
        <Reveal><h2 className="display text-[clamp(2.4rem,5vw,3.6rem)] max-w-[18ch]">{g.title}</h2>
          {g.intro && <p className="mt-4 max-w-[56ch] text-[17px] leading-relaxed text-ink-soft">{g.intro}</p>}</Reveal>
      </div>
      <div className="no-scrollbar mt-10 flex gap-4 overflow-x-auto px-5 pb-24 sm:px-8 md:pb-28 xl:px-[max(2rem,calc((100vw_-_1200px)/2_+_2rem))]">
        {g.items.map((it, i) => (
          <motion.figure key={it.src} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, ease, delay: Math.min(i, 4) * 0.06 }} className="group w-[72vw] shrink-0 sm:w-[320px]">
            <div className="aspect-[4/5] overflow-hidden rounded-md bg-paper">
              <img src={img(it.src)} alt={it.alt} loading="lazy" style={{ objectPosition: it.position || 'center' }} className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]" />
            </div>
            <figcaption className="mt-3 text-[15px] font-semibold">{it.caption}</figcaption>
          </motion.figure>
        ))}
      </div>
    </section>
  )
}

/* ---------- timeline / highlights ---------- */
function Timeline({ site }) {
  const t = site.timeline
  if (!t) return null
  return (
    <section className="bg-paper">
      <div className="mx-auto grid max-w-[1200px] items-start gap-12 px-5 py-24 sm:px-8 md:grid-cols-[1fr_0.9fr] md:gap-16 md:py-32">
        <div>
          <Reveal><h2 className="display text-[clamp(2.4rem,5vw,3.8rem)] max-w-[15ch]">{t.title}</h2></Reveal>
          <dl className="mt-10 border-t border-rule">
            {t.rows.map((r, i) => (
              <Reveal key={r.k} delay={i * 0.05}>
                <div className="grid grid-cols-[110px_1fr] gap-6 border-b border-rule py-5 sm:grid-cols-[150px_1fr]">
                  <dt className="display text-[26px] text-brand sm:text-[30px]">{r.k}</dt>
                  <dd className="pt-1.5 text-[16px] leading-relaxed text-ink-soft">{r.v}</dd>
                </div>
              </Reveal>
            ))}
          </dl>
        </div>
        <Reveal delay={0.1} className="md:sticky md:top-24">
          <div className={`overflow-hidden rounded-md shadow-[0_18px_50px_-20px_rgba(0,0,0,.35)] ${t.photo.aspect || 'aspect-[4/5]'}`}>
            <img src={img(t.photo.src)} alt={t.photo.alt} loading="lazy" style={{ objectPosition: t.photo.position || 'center' }} className="h-full w-full object-cover" />
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* ---------- reviews ---------- */
function Reviews({ site }) {
  const r = site.reviews
  if (!r) return null
  return (
    <section className="bg-brand text-on-brand">
      <div className="mx-auto max-w-[1200px] px-5 py-24 sm:px-8 md:py-28">
        <Reveal><h2 className="display text-[clamp(2.4rem,5vw,3.6rem)] max-w-[20ch]">{r.title}</h2>
          {r.note && <p className="mt-3 text-[15px] opacity-85">{r.note}</p>}</Reveal>
        <div className="mt-12 grid gap-x-12 gap-y-10 md:grid-cols-2">
          {r.items.map((q, i) => (
            <Reveal key={q.who} delay={i * 0.06}>
              <figure className="border-t border-current/25 pt-6">
                <blockquote className="display text-[23px] leading-[1.35] sm:text-[26px]">“{q.text}”</blockquote>
                <figcaption className="mt-4 text-[14px] font-semibold opacity-85">{q.who}{q.src ? `, ${q.src}` : ''}</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- order / party form ---------- */
function Field({ label, children, wide }) {
  return <label className={`block ${wide ? 'sm:col-span-2' : ''}`}><span className="mb-1.5 block text-[14px] font-semibold">{label}</span>{children}</label>
}
const inputCls = 'w-full rounded-md border border-rule bg-white px-3.5 py-3 text-[15px] text-ink placeholder:text-ink-soft/70 focus:border-brand focus:outline-none'

function OrderForm({ site }) {
  const f = site.form
  const [sent, setSent] = useState(false)
  return (
    <section id="order" className="scroll-mt-16 bg-paper-2">
      <div className="mx-auto grid max-w-[1200px] gap-12 px-5 py-24 sm:px-8 md:grid-cols-[0.9fr_1.1fr] md:gap-16 md:py-32">
        <Reveal>
          <h2 className="display text-[clamp(2.4rem,5vw,3.6rem)] max-w-[15ch]">{f.title}</h2>
          <p className="mt-5 max-w-[50ch] text-[17px] leading-[1.7] text-ink-soft">{f.intro}</p>
          {f.photo && <div className="mt-8 aspect-[4/3] overflow-hidden rounded-md"><img src={img(f.photo.src)} alt={f.photo.alt} loading="lazy" style={{ objectPosition: f.photo.position || 'center' }} className="h-full w-full object-cover" /></div>}
        </Reveal>
        <Reveal delay={0.08}>
          <div className="rounded-md border border-rule bg-paper p-6 shadow-[0_24px_60px_-30px_rgba(0,0,0,.3)] sm:p-9">
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div key="done" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="py-10 text-center">
                  <span className="mx-auto grid size-14 place-items-center rounded-full bg-brand text-on-brand"><Check className="size-7" /></span>
                  <h3 className="display mt-6 text-[30px]">Thanks, we got it</h3>
                  <p className="mx-auto mt-3 max-w-[38ch] text-[16px] text-ink-soft">{f.thanks}</p>
                  <button onClick={() => setSent(false)} className="mt-6 text-[15px] font-semibold text-brand underline">Start another request</button>
                </motion.div>
              ) : (
                <motion.form key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onSubmit={(e) => { e.preventDefault(); setSent(true) }} className="grid gap-5 sm:grid-cols-2">
                  <h3 className="display text-[28px] sm:col-span-2">{f.formTitle}</h3>
                  <Field label="Your name"><input required className={inputCls} autoComplete="name" /></Field>
                  <Field label="Phone"><input required type="tel" className={inputCls} autoComplete="tel" placeholder="(516) 555-0123" /></Field>
                  <Field label="Email" wide><input type="email" className={inputCls} autoComplete="email" placeholder="you@example.com" /></Field>
                  <Field label={f.dateLabel || 'Date'}><input required type="date" className={inputCls} /></Field>
                  <Field label="How many people"><input type="number" min="1" className={inputCls} placeholder="20" /></Field>
                  <Field label="What do you need" wide>
                    <select className={inputCls} defaultValue={f.options[0]}>{f.options.map((o) => <option key={o}>{o}</option>)}</select>
                  </Field>
                  <Field label="Anything else" wide><textarea rows={4} className={inputCls} placeholder={f.placeholder} /></Field>
                  <div className="flex flex-wrap items-center justify-between gap-4 sm:col-span-2">
                    <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-md bg-brand px-6 py-3.5 text-[16px] font-semibold text-on-brand transition-colors hover:bg-brand-deep">Send my request <ArrowRight className="size-[18px]" /></button>
                    <span className="text-[14px] text-ink-soft">Or call <a className="font-semibold text-ink underline" href={`tel:${site.tel}`}>{site.phone}</a></span>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* ---------- visit ---------- */
function Socials({ site, tone = 'light' }) {
  const cls = tone === 'light' ? 'border-rule hover:border-ink/40 text-ink' : 'border-white/25 hover:border-white/60 text-white'
  return (
    <ul className="flex flex-wrap gap-2">
      {site.socials.map((s) => (
        <li key={s.url}><a href={s.url} target="_blank" rel="noopener" aria-label={s.label} className={`inline-flex items-center gap-2 rounded-md border px-3 py-2 text-[14px] font-medium transition-colors ${cls}`}><SocialIcon kind={s.kind} />{(tone === 'light' || !['facebook', 'instagram', 'x', 'youtube', 'tiktok'].includes(s.kind)) && s.label}</a></li>
      ))}
    </ul>
  )
}

function Visit({ site }) {
  const v = site.visit
  return (
    <section id="visit" className="scroll-mt-16 bg-paper">
      <div className="mx-auto grid max-w-[1200px] gap-12 px-5 py-24 sm:px-8 md:grid-cols-2 md:gap-16 md:py-32">
        <Reveal>
          <h2 className="display text-[clamp(2.8rem,6vw,4.4rem)]">Visit</h2>
          <div className="mt-9 space-y-8 text-[16px]">
            {v.locations ? v.locations.map((l) => (
              <div key={l.name} className="flex gap-4"><MapPin className="mt-0.5 size-5 shrink-0 text-brand" strokeWidth={1.8} />
                <div><p className="display text-[24px]">{l.name}</p><p className="mt-1">{l.address1}, {l.address2}</p>
                  <p className="mt-1"><a href={`tel:${l.tel}`} className="font-semibold underline tnum">{l.phone}</a>{l.note && <span className="text-ink-soft"> · {l.note}</span>}</p>
                  <a href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(l.mapQuery)}`} target="_blank" rel="noopener" className="mt-2 inline-flex items-center gap-1.5 font-semibold text-brand underline"><Navigation className="size-4" />Get directions</a></div></div>
            )) : (
            <div className="flex gap-4"><MapPin className="mt-0.5 size-5 shrink-0 text-brand" strokeWidth={1.8} />
              <div><p className="font-semibold">{v.address1}</p><p className="text-ink-soft">{v.address2}</p>
                <a href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(v.mapQuery)}`} target="_blank" rel="noopener" className="mt-2 inline-flex items-center gap-1.5 font-semibold text-brand underline"><Navigation className="size-4" />Get directions</a></div></div>
            )}
            {v.hours && <div className="flex gap-4"><Clock className="mt-0.5 size-5 shrink-0 text-brand" strokeWidth={1.8} />
              <div className="w-full max-w-[380px]">
                <table className="w-full tnum"><tbody>{v.hours.map(([d, h]) => <tr key={d} className="border-b border-rule last:border-0"><td className="py-2 pr-4">{d}</td><td className="py-2 text-right font-semibold">{h}</td></tr>)}</tbody></table>
                {v.hoursNote && <p className="mt-2 text-[14px] text-ink-soft">{v.hoursNote}</p>}
              </div></div>}
            {!v.locations && <div className="flex gap-4"><Phone className="mt-0.5 size-5 shrink-0 text-brand" strokeWidth={1.8} /><a href={`tel:${site.tel}`} className="font-semibold underline tnum">{site.phone}</a></div>}
            {v.locations && v.hoursNote && <p className="text-[14px] text-ink-soft">{v.hoursNote}</p>}
            {v.email && <div className="flex gap-4"><Mail className="mt-0.5 size-5 shrink-0 text-brand" strokeWidth={1.8} /><a href={`mailto:${v.email}`} className="font-semibold underline">{v.email}</a></div>}
            {site.socials?.length > 0 && <div><p className="mb-3 text-[14px] font-semibold text-ink-soft">{site.socialsTitle || `Follow ${site.name}`}</p><Socials site={site} /></div>}
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <div className="h-full min-h-[360px] overflow-hidden rounded-md border border-rule bg-paper-2">
            <iframe title={`Map to ${site.name}`} className="h-full min-h-[360px] w-full" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src={`https://maps.google.com/maps?q=${encodeURIComponent(v.mapQuery)}&z=16&output=embed`} />
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function Footer({ site }) {
  return (
    <footer className="bg-night pb-28 text-night-ink sm:pb-10">
      <div className="mx-auto max-w-[1200px] px-5 pt-20 sm:px-8">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="display text-[clamp(3rem,8vw,6rem)] max-w-[12ch]">{site.name}</p>
            <p className="mt-4 text-[15px] text-night-soft">{site.footerLine}</p>
          </div>
          <div className="space-y-4 md:text-right">
            <a href={`tel:${site.tel}`} className="block text-[17px] font-semibold underline tnum">{site.phone}</a>
            {site.visit.locations ? site.visit.locations.map((l) => <p key={l.name} className="text-[14px] text-night-soft">{l.name}: {l.address1}, {l.address2} · <a href={`tel:${l.tel}`} className="underline">{l.phone}</a></p>) : <p className="text-[14px] text-night-soft">{site.visit.address1}<br />{site.visit.address2}</p>}
            <div className="md:flex md:justify-end"><Socials site={site} tone="dark" /></div>
          </div>
        </div>
        <div className="mt-14 border-t border-white/15 pt-6 text-[13px] text-night-soft">
          <p>Concept by JK Solutions NY for {site.name}. Website concept by JK Solutions NY. {site.photoCredit}</p>
        </div>
      </div>
    </footer>
  )
}

function MobileBar({ site }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 gap-2 border-t border-rule bg-paper/95 p-3 backdrop-blur sm:hidden" style={{ paddingBottom: 'max(12px, env(safe-area-inset-bottom))' }}>
      <a href="#menu" className="inline-flex items-center justify-center gap-2 rounded-md bg-brand py-3 text-[15px] font-semibold text-on-brand">See the menu</a>
      <a href={`tel:${site.tel}`} className="inline-flex items-center justify-center gap-2 rounded-md border border-rule py-3 text-[15px] font-semibold text-ink"><Phone className="size-4" />Call</a>
    </div>
  )
}

export default function App({ site }) {
  useLenis()
  return (
    <>
      <Nav site={site} />
      <main>
        <Hero site={site} />
        <Story site={site} />
        <Menu site={site} />
        <Gallery site={site} />
        <Timeline site={site} />
        <Reviews site={site} />
        <OrderForm site={site} />
        <Visit site={site} />
      </main>
      <Footer site={site} />
      <MobileBar site={site} />
    </>
  )
}
