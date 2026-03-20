import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence, useInView, useScroll, useTransform } from 'framer-motion'

// ─────────────────────────────────────────────
// DATA
// ─────────────────────────────────────────────

const SPECIALTIES = [
  'Drainage lymphatique manuel',
  'Dysfonctions temporo-mandibulaire',
  'Kinésithérapie générale',
  'Kinésithérapie en gériatrie',
  'Kinésithérapie en pédiatrie',
  'Kinésithérapie respiratoire',
  'Kinésithérapie en neurologie',
  'Kinésithérapie sportive',
  'Rééducation post-opératoire',
  'Rééducation à la marche',
  'Revalidation post-AVC',
  'Revalidation cardio-pulmonaire',
  'Thérapie manuelle orthopédique',
]

const SPECIALTIES_R2 = [
  'Kinésithérapie sportive',
  'Revalidation post-AVC',
  'Drainage lymphatique manuel',
  'Kinésithérapie en neurologie',
  'Thérapie manuelle orthopédique',
  'Kinésithérapie respiratoire',
  'Rééducation post-opératoire',
  'Revalidation cardio-pulmonaire',
  'Kinésithérapie en gériatrie',
  'Kinésithérapie en pédiatrie',
  'Dysfonctions temporo-mandibulaire',
  'Rééducation à la marche',
  'Kinésithérapie générale',
]

const SERVICES = [
  {
    number: '01',
    title: 'Qualité des soins',
    description:
      "Nos kinésithérapeutes, tous titulaires d'un master en kinésithérapie, vous offrent des soins de qualité. Leur expertise garantit une prise en charge professionnelle, adaptée à chaque patient.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
        <path d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    number: '02',
    title: 'Prise en charge complète',
    description:
      "Nos kinésithérapeutes traitent divers troubles conformément à la prescription médicale. Douleurs musculaires, mobilité réduite ou autres pathologies — nous assurons une prise en charge complète et personnalisée.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
        <path d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25zM6.75 12h.008v.008H6.75V12zm0 3h.008v.008H6.75V15zm0 3h.008v.008H6.75V18z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    number: '03',
    title: 'Approche holistique',
    description:
      "Nous considérons non seulement les symptômes, mais aussi les facteurs externes. En travaillant avec nos patients et leurs médecins, nous visons à restaurer l'autonomie et à améliorer la qualité de vie.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
        <path d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
]

const FOUNDERS = [
  { name: 'ARIGUI Yassine',  role: 'Administrateur · Co-fondateur', title: 'Kinésithérapeute' },
  { name: 'ISMAÏL Ayyoub',   role: 'Administrateur · Co-fondateur', title: 'Kinésithérapeute' },
]

const THERAPISTS = [
  'ANDRÉAS Thomas', 'MARTIN Antoine', 'PÉRIDON Jean', 'SECRETIN Thomas',
  'MADIH Yassine',  'MENNIG Quentin', 'BIZIEN Alwena', 'DECOURT Elouan',
  'BRISACK Marvin', 'VAN BELLINGEN Alexia', 'MÉROT Lou', 'MARCINIAK Noah',
  'PEZESHKIAN Massih',
]

const ADMIN = [
  { name: 'VACA LOPEZ Marlyn', role: 'Employée administrative' },
  { name: 'KROSI Sead',        role: 'Employé administratif'  },
  { name: 'ROMDHANI Farah',    role: 'Employée administrative' },
]

const PARTNERS = [
  { src: '/images/osteo-home.svg',                      alt: 'Ostéo Home'            },
  { src: '/images/maison-medical-antenne-tournesol.svg', alt: 'Antenne Tournesol'     },
  { src: '/images/cfb.svg',                             alt: 'CFB'                   },
  { src: '/images/maison-medicale-neptune.svg',         alt: 'Maison Médicale Neptune'},
  { src: '/images/maison-medicale-du-nord.svg',         alt: 'Maison Médicale du Nord'},
  { src: '/images/semiramis.svg',                       alt: 'Sémiramis'             },
  { src: '/images/cosedi.svg',                          alt: 'Cosedi'                },
  { src: '/images/maison-medicale-univers-sante.svg',   alt: 'Univers Santé'         },
]

const STEPS = [
  {
    number: '01',
    title: 'Prise de Contact',
    description: 'Contactez-nous via le formulaire ci-dessous, par mail ou par téléphone pour une première prise de contact.',
  },
  {
    number: '02',
    title: 'Séance bilan',
    description: "La première séance établit un bilan complet afin d'objectiver l'état de santé et d'élaborer un plan de traitement.",
  },
  {
    number: '03',
    title: 'Traitement personnalisé',
    description: '2 à 5 séances par semaine à domicile selon la pathologie et la disponibilité du kinésithérapeute.',
  },
  {
    number: '04',
    title: 'Fin de traitement',
    description: "Un rapport de fin de traitement est transmis au médecin référant pour décision de continuation ou d'arrêt.",
  },
]

// ─────────────────────────────────────────────
// AVATAR UTILS
// ─────────────────────────────────────────────

const AVATAR_PALETTES = [
  { bg: '#1a2f1c', text: '#c9a96e' },
  { bg: '#2d4f2e', text: '#faf8f3' },
  { bg: '#3d5e3f', text: '#faf8f3' },
  { bg: '#384a39', text: '#c9a96e' },
  { bg: '#5a8056', text: '#faf8f3' },
  { bg: '#456742', text: '#faf8f3' },
  { bg: '#263726', text: '#a8c1a5' },
]

function getInitials(fullName) {
  const parts = fullName.trim().split(/\s+/)
  if (parts.length === 1) return parts[0][0].toUpperCase()
  return (parts[parts.length - 1][0] + parts[0][0]).toUpperCase()
}

function getAvatarPalette(name) {
  let hash = 0
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash)
  return AVATAR_PALETTES[Math.abs(hash) % AVATAR_PALETTES.length]
}

// ─────────────────────────────────────────────
// SHARED PRIMITIVES
// ─────────────────────────────────────────────

function FadeUp({ children, delay = 0, className = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 44 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.95, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

function FadeIn({ children, delay = 0, className = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, scale: 0.97 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 1.1, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

function SectionLabel({ children, light = false }) {
  return (
    <div className="flex items-center gap-3 mb-5">
      <div className={`w-7 h-px ${light ? 'bg-gold/60' : 'bg-gold/80'}`} />
      <span className={`font-body text-[10px] tracking-[0.35em] uppercase font-medium ${light ? 'text-gold/70' : 'text-gold'}`}>
        {children}
      </span>
    </div>
  )
}

function Avatar({ name, size = 'md' }) {
  const palette = getAvatarPalette(name)
  const initials = getInitials(name)
  const sizes = { sm: 'w-9 h-9 text-[10px]', md: 'w-14 h-14 text-sm', lg: 'w-20 h-20 text-base' }
  return (
    <div
      className={`rounded-full flex items-center justify-center font-heading font-semibold flex-shrink-0 select-none ${sizes[size]}`}
      style={{ backgroundColor: palette.bg, color: palette.text }}
      aria-label={name}
    >
      {initials}
    </div>
  )
}

// ─────────────────────────────────────────────
// NAVBAR
// ─────────────────────────────────────────────

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { href: '#about',      label: 'À propos'    },
    { href: '#specialties', label: 'Spécialités' },
    { href: '#services',   label: 'Services'    },
    { href: '#team',       label: 'Équipe'      },
    { href: '#zone',       label: 'Zone'        },
    { href: '#contact',    label: 'Contact'     },
  ]

  return (
    <motion.header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-ivory/97 backdrop-blur-xl shadow-sm border-b border-sage-100/80'
          : 'bg-transparent'
      }`}
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between h-[72px]">
        {/* Logo */}
        <a href="#" className="flex-shrink-0">
          <img
            src="https://d1a9rdrdxa9czd.cloudfront.net/kcv-main-logo.svg"
            alt="Kinéchezvous"
            className="h-8 w-auto"
            onError={e => {
              e.currentTarget.style.display = 'none'
              e.currentTarget.nextElementSibling.style.display = 'block'
            }}
          />
          <span className={`font-heading text-lg font-semibold ${scrolled ? 'text-charcoal' : 'text-ivory'}`} style={{ display: 'none' }}>
            Kinéchezvous
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {links.map(l => (
            <a
              key={l.href}
              href={l.href}
              className={`font-body text-[13px] tracking-wide transition-colors duration-200 ${
                scrolled ? 'text-charcoal/55 hover:text-charcoal' : 'text-ivory/65 hover:text-ivory'
              }`}
            >
              {l.label}
            </a>
          ))}
        </nav>

        {/* CTAs */}
        <div className="hidden lg:flex items-center gap-5">
          <a
            href="tel:+3223742073"
            className={`font-body text-[13px] font-medium transition-colors ${scrolled ? 'text-sage-600' : 'text-gold'}`}
          >
            +32 2 374 20 73
          </a>
          <a
            href="#contact"
            className={`font-body text-[13px] font-medium px-5 py-2.5 rounded-full transition-all duration-300 ${
              scrolled
                ? 'bg-charcoal text-ivory hover:bg-sage-900'
                : 'bg-gold text-charcoal hover:bg-gold/90'
            }`}
          >
            Prendre RDV
          </a>
        </div>

        {/* Hamburger */}
        <button
          className="lg:hidden p-2 flex flex-col gap-[5px]"
          onClick={() => setMenuOpen(v => !v)}
          aria-label="Menu"
        >
          {[0, 1, 2].map(i => (
            <motion.span
              key={i}
              className={`block h-[1.5px] rounded-full transition-colors ${scrolled ? 'bg-charcoal' : 'bg-ivory'}`}
              animate={
                i === 0 ? (menuOpen ? { width: 22, rotate: 45, y: 6.5 }  : { width: 22, rotate: 0, y: 0 })
                : i === 1 ? { opacity: menuOpen ? 0 : 1 }
                : (menuOpen ? { width: 22, rotate: -45, y: -6.5 } : { width: 15, rotate: 0, y: 0 })
              }
              style={{ width: i === 2 ? 15 : 22 }}
            />
          ))}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden bg-ivory border-t border-sage-100"
          >
            <div className="px-6 py-5 flex flex-col">
              {links.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.045 }}
                  className="font-body text-charcoal text-[15px] py-3.5 border-b border-sage-50 last:border-0 hover:text-sage-600 transition-colors flex items-center justify-between"
                >
                  {l.label}
                  <svg className="w-4 h-4 text-sage-300" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path d="M8.25 4.5l7.5 7.5-7.5 7.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </motion.a>
              ))}
              <div className="flex flex-col gap-3 mt-5 pt-2">
                <a href="tel:+3223742073" className="font-body text-sage-600 font-medium text-sm">
                  +32 2 374 20 73
                </a>
                <a
                  href="#contact"
                  onClick={() => setMenuOpen(false)}
                  className="font-body text-sm bg-charcoal text-ivory py-3.5 rounded-xl text-center hover:bg-sage-900 transition-colors"
                >
                  Prendre rendez-vous
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}

// ─────────────────────────────────────────────
// HERO
// ─────────────────────────────────────────────

function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const yText    = useTransform(scrollYProgress, [0, 1], ['0%', '28%'])
  const opacity  = useTransform(scrollYProgress, [0, 0.65], [1, 0])

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex flex-col overflow-hidden"
      style={{ background: 'linear-gradient(140deg, #060d07 0%, #0e1a0f 30%, #152417 60%, #1d3c1f 85%, #2d5030 100%)' }}
    >
      {/* Fine grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)',
          backgroundSize: '90px 90px',
          maskImage: 'radial-gradient(ellipse at 60% 40%, black 20%, transparent 75%)',
        }}
      />

      {/* Ambient glows */}
      <div
        className="absolute pointer-events-none animate-pulse-glow"
        style={{
          top: '-10%', right: '-5%',
          width: 900, height: 900,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(90,128,86,0.18) 0%, transparent 65%)',
        }}
      />
      <div
        className="absolute pointer-events-none"
        style={{
          bottom: '-20%', left: '-10%',
          width: 700, height: 700,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(201,169,110,0.07) 0%, transparent 65%)',
        }}
      />

      {/* Decorative rotating rings */}
      <motion.div
        className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-[35%] w-[700px] h-[700px] rounded-full border border-sage-700/25 pointer-events-none"
        animate={{ rotate: 360 }}
        transition={{ duration: 120, repeat: Infinity, ease: 'linear' }}
      />
      <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-[48%] w-[950px] h-[950px] rounded-full border border-sage-800/15 pointer-events-none" />
      <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-[60%] w-[1200px] h-[1200px] rounded-full border border-sage-900/10 pointer-events-none" />

      {/* Vertical accent line */}
      <div className="absolute top-0 right-[38%] w-px h-full bg-gradient-to-b from-transparent via-sage-700/25 to-transparent hidden xl:block" />

      {/* Main content */}
      <motion.div
        style={{ y: yText, opacity }}
        className="relative z-10 flex-1 flex flex-col max-w-7xl mx-auto px-6 lg:px-12 w-full pt-36 pb-24"
      >
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center gap-3 mb-14"
        >
          <div className="w-6 h-px bg-gold/70" />
          <span className="font-body text-gold/70 text-[10px] tracking-[0.4em] uppercase">
            Bruxelles · Kinésithérapie à domicile
          </span>
        </motion.div>

        <div className="grid lg:grid-cols-[1fr_220px] gap-10 lg:gap-16 items-start">
          {/* Headline */}
          <div>
            {/* Staggered word reveal */}
            {['Kiné', 'chez', 'vous.'].map((word, i) => (
              <div key={word} className="overflow-hidden leading-[0.82]">
                <motion.div
                  className="font-heading"
                  style={{
                    fontSize: 'clamp(4.5rem, 12vw, 11rem)',
                    color: i === 1 ? '#c9a96e' : '#faf8f3',
                    fontStyle: i === 1 ? 'italic' : 'normal',
                  }}
                  initial={{ y: '105%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1.05, delay: 0.3 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                >
                  {word}
                </motion.div>
              </div>
            ))}

            {/* Tagline + CTAs */}
            <motion.div
              className="flex flex-col sm:flex-row gap-7 items-start sm:items-center mt-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.85 }}
            >
              <p className="font-body text-sage-400/90 text-[14px] leading-relaxed border-l-2 border-sage-700/50 pl-4 max-w-[240px]">
                Votre kinésithérapeute à domicile sur Bruxelles en un clic.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href="#contact"
                  className="group inline-flex items-center gap-3 bg-gold text-charcoal font-body font-semibold text-[13px] tracking-wide px-7 py-3.5 rounded-full hover:bg-gold/90 transition-all duration-300"
                >
                  Prendre rendez-vous
                  <svg
                    className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-300"
                    fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"
                  >
                    <path d="M4.5 12h15m0 0l-6.75-6.75M19.5 12l-6.75 6.75" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
                <a
                  href="#about"
                  className="inline-flex items-center justify-center gap-2 border border-ivory/20 text-ivory/65 font-body text-[13px] px-7 py-3.5 rounded-full hover:border-ivory/40 hover:text-ivory transition-all duration-300"
                >
                  Découvrir
                </a>
              </div>
            </motion.div>
          </div>

          {/* Stats panel — desktop */}
          <motion.div
            className="hidden lg:flex flex-col divide-y divide-sage-800/50 border border-sage-700/35 rounded-2xl overflow-hidden mt-6"
            style={{ background: 'rgba(20,40,21,0.45)', backdropFilter: 'blur(10px)' }}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.95, delay: 1.1, ease: [0.22, 1, 0.36, 1] }}
          >
            {[
              { value: '13+', label: 'Kinésithérapeutes' },
              { value: '19',  label: 'Communes'          },
              { value: '8',   label: 'Partenaires'       },
              { value: '100%', label: 'À domicile'       },
            ].map(s => (
              <div key={s.label} className="px-7 py-6 hover:bg-sage-900/40 transition-colors">
                <div className="font-heading text-ivory" style={{ fontSize: '2.4rem', lineHeight: 1 }}>
                  {s.value}
                </div>
                <div className="font-body text-sage-600 text-[10px] tracking-[0.2em] uppercase mt-1.5">
                  {s.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </motion.div>

      {/* Stats bar — mobile */}
      <motion.div
        className="relative z-10 lg:hidden border-t border-sage-800/50"
        style={{ background: 'rgba(14,26,15,0.6)', backdropFilter: 'blur(10px)' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.8 }}
      >
        <div className="flex divide-x divide-sage-800/50">
          {[
            { value: '13+',  label: 'Kinés'   },
            { value: '19',   label: 'Communes' },
            { value: '100%', label: 'Domicile' },
          ].map(s => (
            <div key={s.label} className="flex-1 py-5 text-center">
              <div className="font-heading text-ivory" style={{ fontSize: '1.6rem' }}>{s.value}</div>
              <div className="font-body text-sage-600 text-[9px] tracking-[0.2em] uppercase mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-2 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.7, duration: 0.7 }}
      >
        <span className="font-body text-sage-700 text-[9px] tracking-[0.35em] uppercase">Défiler</span>
        <motion.div
          className="w-px h-10 bg-gradient-to-b from-gold/50 to-transparent"
          animate={{ scaleY: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2.2, repeat: Infinity }}
        />
      </motion.div>

      {/* Wave */}
      <div className="absolute bottom-0 inset-x-0 pointer-events-none">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full block">
          <path d="M0 40C360 80 720 0 1080 40C1260 60 1380 52 1440 40V80H0V40Z" fill="#faf8f3" />
        </svg>
      </div>
    </section>
  )
}

// ─────────────────────────────────────────────
// ABOUT
// ─────────────────────────────────────────────

function About() {
  return (
    <section id="about" className="py-40 bg-ivory relative overflow-hidden">
      {/* Ghost lettering */}
      <div
        className="absolute top-0 right-0 font-heading select-none pointer-events-none text-charcoal/[0.022] leading-none hidden xl:block"
        style={{ fontSize: '20rem', lineHeight: 0.85, transform: 'translate(5%, -8%)' }}
      >
        KCV
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <FadeUp>
          <SectionLabel>Qui sommes-nous</SectionLabel>
        </FadeUp>

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-32 items-start mt-8">
          {/* Left — quote */}
          <FadeUp delay={0.06}>
            <div className="relative">
              <div
                className="absolute -top-4 -left-5 font-accent text-sage-100 select-none pointer-events-none leading-none"
                style={{ fontSize: '9rem', lineHeight: 1 }}
              >
                "
              </div>
              <blockquote
                className="relative font-accent text-charcoal leading-[1.15]"
                style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.65rem)' }}
              >
                Une équipe de kinésithérapeutes à votre service,{' '}
                <em className="text-sage-600 not-italic font-semibold">chez vous.</em>
              </blockquote>

              <div className="mt-10 w-14 h-px bg-gold/60" />

              <div className="mt-7">
                <a
                  href="#contact"
                  className="group inline-flex items-center gap-3 font-body text-[13px] text-sage-600 font-medium hover:text-charcoal transition-colors"
                >
                  Nous contacter
                  <span className="w-5 h-px bg-sage-500 group-hover:w-10 transition-all duration-400 block" />
                </a>
              </div>
            </div>
          </FadeUp>

          {/* Right — text + stats */}
          <FadeUp delay={0.16}>
            <div className="space-y-5">
              <p className="font-body text-charcoal/58 text-[15px] leading-loose">
                Kinéchezvous est une équipe de kinésithérapeutes se déplaçant à votre domicile. Nos experts en
                rééducation mettent leur savoir-faire à votre service pour retrouver votre autonomie.
              </p>
              <p className="font-body text-charcoal/58 text-[15px] leading-loose">
                Comptez sur notre équipe — du thérapeute au secrétaire — pour atteindre vos objectifs de santé.
                Chaque kinésithérapeute est titulaire d'un master universitaire.
              </p>

              {/* Stats grid */}
              <div className="grid grid-cols-3 gap-5 pt-9 mt-5 border-t border-sage-100">
                {[
                  { value: '13+',  label: 'Thérapeutes', sub: 'certifiés'     },
                  { value: '19',   label: 'Communes',    sub: 'bruxelloises'  },
                  { value: '100%', label: 'À domicile',  sub: 'toujours'      },
                ].map((s, i) => (
                  <FadeUp key={s.label} delay={0.28 + i * 0.1}>
                    <div>
                      <div
                        className="font-heading text-sage-600 leading-none mb-2"
                        style={{ fontSize: 'clamp(1.9rem, 3vw, 2.6rem)' }}
                      >
                        {s.value}
                      </div>
                      <div className="font-body text-charcoal text-[13px] font-medium">{s.label}</div>
                      <div className="font-body text-charcoal/35 text-[11px] mt-0.5">{s.sub}</div>
                    </div>
                  </FadeUp>
                ))}
              </div>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  )
}

// ─────────────────────────────────────────────
// SPECIALTIES
// ─────────────────────────────────────────────

function Specialties() {
  const d1 = [...SPECIALTIES,   ...SPECIALTIES  ]
  const d2 = [...SPECIALTIES_R2, ...SPECIALTIES_R2]

  return (
    <section id="specialties" className="py-28 overflow-hidden grain relative" style={{ background: '#0e1a0f' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12 mb-14 relative z-10">
        <FadeUp>
          <SectionLabel light>Spécialités</SectionLabel>
          <h2 className="font-heading text-ivory leading-tight" style={{ fontSize: 'clamp(2.4rem, 5vw, 4.2rem)' }}>
            Nos domaines<br />d'expertise
          </h2>
        </FadeUp>
      </div>

      {/* Row 1 → left */}
      <div className="relative overflow-hidden py-2.5 mb-3 z-10">
        <div className="absolute inset-y-0 left-0 w-32 z-10 pointer-events-none" style={{ background: 'linear-gradient(to right, #0e1a0f, transparent)' }} />
        <div className="absolute inset-y-0 right-0 w-32 z-10 pointer-events-none" style={{ background: 'linear-gradient(to left, #0e1a0f, transparent)' }} />
        <div className="marquee-track">
          {d1.map((s, i) => (
            <div key={i} className="flex-shrink-0 flex items-center gap-2.5 mx-2">
              <div
                className="whitespace-nowrap font-body text-[13px] text-sage-300 border border-sage-700/40 rounded-full px-5 py-2 hover:border-gold/40 hover:text-ivory transition-all duration-300 cursor-default"
                style={{ background: 'rgba(29,60,31,0.35)' }}
              >
                {s}
              </div>
              <div className="w-1 h-1 rounded-full bg-gold/35 flex-shrink-0" />
            </div>
          ))}
        </div>
      </div>

      {/* Row 2 → right */}
      <div className="relative overflow-hidden py-2.5 z-10">
        <div className="absolute inset-y-0 left-0 w-32 z-10 pointer-events-none" style={{ background: 'linear-gradient(to right, #0e1a0f, transparent)' }} />
        <div className="absolute inset-y-0 right-0 w-32 z-10 pointer-events-none" style={{ background: 'linear-gradient(to left, #0e1a0f, transparent)' }} />
        <div className="marquee-track-reverse">
          {d2.map((s, i) => (
            <div key={i} className="flex-shrink-0 flex items-center gap-2.5 mx-2">
              <div className="w-1 h-1 rounded-full bg-sage-700/50 flex-shrink-0" />
              <div className="whitespace-nowrap font-body text-[13px] text-sage-600 border border-sage-800/50 rounded-full px-5 py-2 hover:border-sage-600/50 hover:text-sage-300 transition-all duration-300 cursor-default">
                {s}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─────────────────────────────────────────────
// SERVICES
// ─────────────────────────────────────────────

function Services() {
  return (
    <section id="services" className="py-40 bg-ivory relative overflow-hidden">
      {/* Radial glow */}
      <div
        className="absolute bottom-0 right-0 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(90,128,86,0.06) 0%, transparent 70%)',
          transform: 'translate(30%, 30%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 mb-24">
          <FadeUp>
            <SectionLabel>Nos services</SectionLabel>
            <h2 className="font-heading text-charcoal leading-tight" style={{ fontSize: 'clamp(2.4rem, 5vw, 4.2rem)' }}>
              Ce que nous<br />offrons
            </h2>
          </FadeUp>
          <FadeUp delay={0.1}>
            <p className="font-body text-charcoal/42 text-[14px] leading-loose max-w-[260px]">
              Des soins personnalisés, adaptés à chaque patient, dispensés directement à votre domicile.
            </p>
          </FadeUp>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {SERVICES.map((svc, i) => (
            <FadeUp key={svc.title} delay={i * 0.1}>
              <div className="group relative bg-white rounded-3xl p-9 border border-sage-100 hover:border-sage-300 hover:shadow-2xl hover:-translate-y-2 transition-all duration-400 cursor-default overflow-hidden h-full flex flex-col">
                {/* Hover accent line */}
                <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-sage-400/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Ghost number */}
                <div
                  className="absolute top-5 right-7 font-heading text-sage-50 select-none group-hover:text-sage-100/60 transition-colors duration-300"
                  style={{ fontSize: '5.5rem', lineHeight: 1 }}
                >
                  {svc.number}
                </div>

                {/* Icon */}
                <div className="relative w-12 h-12 rounded-2xl bg-sage-50 group-hover:bg-sage-500 flex items-center justify-center text-sage-500 group-hover:text-ivory transition-all duration-400 mb-8">
                  {svc.icon}
                </div>

                {/* Content */}
                <div className="relative flex-1 flex flex-col">
                  <h3
                    className="font-heading text-charcoal mb-4 leading-tight"
                    style={{ fontSize: '1.4rem' }}
                  >
                    {svc.title}
                  </h3>
                  <p className="font-body text-charcoal/48 text-[13px] leading-loose flex-1">
                    {svc.description}
                  </p>
                  <div className="mt-8 w-6 h-px bg-gold group-hover:w-14 transition-all duration-400" />
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─────────────────────────────────────────────
// TEAM
// ─────────────────────────────────────────────

function Team() {
  return (
    <section
      id="team"
      className="py-40 overflow-hidden relative grain"
      style={{ background: 'linear-gradient(155deg, #060d07 0%, #0e1a0f 45%, #152417 75%, #1d3c1f 100%)' }}
    >
      {/* Ambient glow */}
      <div
        className="absolute top-1/3 right-0 w-[800px] h-[800px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(90,128,86,0.07) 0%, transparent 65%)', transform: 'translateX(55%)' }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 mb-20">
          <FadeUp>
            <SectionLabel light>L'équipe</SectionLabel>
            <h2 className="font-heading text-ivory leading-tight" style={{ fontSize: 'clamp(2.4rem, 5vw, 4.2rem)' }}>
              Rencontrez<br />nos experts
            </h2>
          </FadeUp>
          <FadeUp delay={0.1}>
            <p className="font-body text-sage-500 text-[14px] leading-loose max-w-[260px]">
              Tous titulaires d'un master, passionnés et dévoués à votre rétablissement.
            </p>
          </FadeUp>
        </div>

        {/* Founders */}
        <div className="grid md:grid-cols-2 gap-4 mb-16">
          {FOUNDERS.map((f, i) => (
            <motion.div
              key={f.name}
              className="group relative flex items-center gap-5 rounded-2xl p-6 border border-sage-700/30 hover:border-gold/25 transition-all duration-300 overflow-hidden"
              style={{ background: 'rgba(21,36,23,0.6)', backdropFilter: 'blur(6px)' }}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.75, delay: 0.08 + i * 0.12 }}
            >
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ background: 'radial-gradient(ellipse at 0% 50%, rgba(201,169,110,0.05) 0%, transparent 65%)' }} />
              <Avatar name={f.name} size="lg" />
              <div className="flex-1 min-w-0 relative">
                <div className="font-heading text-ivory text-xl mb-1 leading-tight">{f.name}</div>
                <div className="font-body text-gold text-[10px] tracking-[0.2em] uppercase mb-1.5">{f.role}</div>
                <div className="font-body text-sage-500 text-[13px]">{f.title}</div>
              </div>
              <div className="w-8 h-8 rounded-full border border-sage-700/40 group-hover:border-gold/30 flex items-center justify-center flex-shrink-0 ml-auto transition-colors">
                <svg className="w-3 h-3 text-sage-600 group-hover:text-gold transition-colors" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M7 17L17 7M17 7H7M17 7v10" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Therapists divider */}
        <div className="flex items-center gap-5 mb-10">
          <div className="flex-1 h-px bg-sage-800/70" />
          <span className="font-body text-sage-600/70 text-[10px] tracking-[0.3em] uppercase whitespace-nowrap">
            Kinésithérapeutes · Master universitaire
          </span>
          <div className="flex-1 h-px bg-sage-800/70" />
        </div>

        {/* Therapists grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-2 mb-16">
          {THERAPISTS.map((name, i) => (
            <motion.div
              key={name}
              className="flex items-center gap-3 py-3 px-4 rounded-xl hover:bg-sage-900/50 transition-colors group cursor-default"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.04 }}
            >
              <Avatar name={name} size="sm" />
              <span className="font-body text-sage-400 text-[12px] leading-tight group-hover:text-ivory transition-colors">
                {name}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Admin divider */}
        <div className="flex items-center gap-5 mb-8">
          <div className="flex-1 h-px bg-sage-800/70" />
          <span className="font-body text-sage-600/70 text-[10px] tracking-[0.3em] uppercase whitespace-nowrap">
            Équipe administrative
          </span>
          <div className="flex-1 h-px bg-sage-800/70" />
        </div>

        {/* Admin */}
        <div className="grid sm:grid-cols-3 gap-3">
          {ADMIN.map((m, i) => (
            <motion.div
              key={m.name}
              className="flex items-center gap-3 py-3.5 px-4 rounded-xl border border-sage-800/50 hover:border-sage-700/70 transition-colors"
              style={{ background: 'rgba(10,19,11,0.5)' }}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Avatar name={m.name} size="sm" />
              <div>
                <div className="font-body text-sage-300 text-[12px]">{m.name}</div>
                <div className="font-body text-sage-600 text-[11px] mt-0.5">{m.role}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─────────────────────────────────────────────
// PARTNERS
// ─────────────────────────────────────────────

function Partners() {
  const doubled = [...PARTNERS, ...PARTNERS]
  return (
    <section className="py-28 bg-ivory overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 mb-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <FadeUp>
            <SectionLabel>Partenaires</SectionLabel>
            <h2 className="font-heading text-charcoal" style={{ fontSize: 'clamp(2.2rem, 4vw, 3.4rem)' }}>
              Ils nous font confiance
            </h2>
          </FadeUp>
          <FadeUp delay={0.1}>
            <p className="font-body text-charcoal/38 text-[13px] max-w-[230px] leading-relaxed">
              Un réseau solide de partenaires santé au cœur de Bruxelles.
            </p>
          </FadeUp>
        </div>
      </div>

      <div className="relative overflow-hidden">
        <div className="absolute inset-y-0 left-0 w-36 z-10 pointer-events-none" style={{ background: 'linear-gradient(to right, #faf8f3, transparent)' }} />
        <div className="absolute inset-y-0 right-0 w-36 z-10 pointer-events-none" style={{ background: 'linear-gradient(to left, #faf8f3, transparent)' }} />
        <div className="marquee-track">
          {doubled.map((p, i) => (
            <div key={i} className="flex-shrink-0 mx-10 flex items-center justify-center h-20 px-2" style={{ width: 180 }}>
              <img
                src={p.src}
                alt={p.alt}
                className="max-h-12 max-w-full object-contain opacity-75 hover:opacity-100 transition-all duration-300"
                onError={e => {
                  e.currentTarget.style.display = 'none'
                  e.currentTarget.nextElementSibling.style.display = 'flex'
                }}
              />
              <div className="items-center justify-center w-full h-10 bg-sage-50 rounded-lg border border-sage-100" style={{ display: 'none' }}>
                <span className="font-body text-sage-400 text-[11px] text-center px-2">{p.alt}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─────────────────────────────────────────────
// ZONE
// ─────────────────────────────────────────────

function Zone() {
  return (
    <section id="zone" className="py-40 overflow-hidden relative" style={{ background: '#f4f7f4' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-28 items-center">
          {/* Map */}
          <FadeIn delay={0.1}>
            <div className="relative">
              {/* Stacked decorative cards */}
              <div
                className="absolute inset-0 rounded-3xl"
                style={{ background: 'linear-gradient(135deg, #cddccb, #a8c1a5)', transform: 'rotate(2.5deg) scale(1.04)', opacity: 0.5 }}
              />
              <div
                className="absolute inset-0 rounded-3xl bg-white"
                style={{ transform: 'rotate(-1deg) scale(1.015)', opacity: 0.8 }}
              />
              <div className="relative bg-white rounded-3xl shadow-2xl p-8 border border-sage-100 overflow-hidden">
                <div className="absolute top-0 right-0 w-36 h-36 rounded-bl-full" style={{ background: 'linear-gradient(135deg, rgba(90,128,86,0.07), transparent)' }} />
                <img
                  src="https://d1a9rdrdxa9czd.cloudfront.net/brussels.svg"
                  alt="Carte de Bruxelles — zone d'intervention"
                  className="w-full h-auto object-contain"
                  style={{ maxHeight: 440, filter: 'sepia(12%) hue-rotate(72deg) saturate(0.8) brightness(0.96)' }}
                />
              </div>
              {/* Badge */}
              <div className="absolute -bottom-5 -right-4 bg-charcoal text-ivory rounded-2xl px-6 py-4 shadow-xl">
                <div className="font-heading text-gold" style={{ fontSize: '2.6rem', lineHeight: 1 }}>19</div>
                <div className="font-body text-sage-500 text-[10px] tracking-[0.2em] uppercase mt-1">communes</div>
              </div>
            </div>
          </FadeIn>

          {/* Text */}
          <FadeUp delay={0.15}>
            <SectionLabel>Zone d'intervention</SectionLabel>
            <h2
              className="font-heading text-charcoal mb-8 leading-tight"
              style={{ fontSize: 'clamp(2.4rem, 4.5vw, 3.8rem)' }}
            >
              Où<br />intervenons‑nous ?
            </h2>
            <p className="font-body text-charcoal/58 text-[15px] leading-loose mb-4">
              Nos kinésithérapeutes se déplacent en vélo ou en scooter, privilégiant le respect de l'environnement.
            </p>
            <p className="font-body text-charcoal/58 text-[15px] leading-loose mb-10">
              Notre zone d'intervention couvre les{' '}
              <strong className="text-charcoal font-semibold">19 communes de Bruxelles</strong>, avec des tournées
              optimisées pour minimiser les temps de trajet.
            </p>

            {/* Feature grid */}
            <div className="grid grid-cols-2 gap-3">
              {[
                {
                  label: 'Éco-mobilité',
                  desc: 'Vélos & scooters',
                  icon: (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                      <path d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  ),
                },
                {
                  label: '19 communes',
                  desc: 'Toute la région',
                  icon: (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                      <path d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  ),
                },
                {
                  label: 'Tournée optimisée',
                  desc: 'Efficacité maximale',
                  icon: (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                      <path d="M9 6.75V15m6-6v8.25m.503 3.498l4.875-2.437c.381-.19.622-.58.622-1.006V4.82c0-.836-.88-1.38-1.628-1.006l-3.869 1.934c-.317.159-.69.159-1.006 0L9.503 3.252a1.125 1.125 0 00-1.006 0L3.622 5.689C3.24 5.88 3 6.27 3 6.695V19.18c0 .836.88 1.38 1.628 1.006l3.869-1.934c.317-.159.69-.159 1.006 0l4.994 2.497c.317.158.69.158 1.006 0z" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  ),
                },
                {
                  label: 'À domicile',
                  desc: 'Chez vous, toujours',
                  icon: (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                      <path d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  ),
                },
              ].map(item => (
                <div key={item.label} className="flex items-start gap-3 bg-white rounded-2xl p-4 border border-sage-100 hover:border-sage-200 transition-colors">
                  <div className="w-8 h-8 rounded-xl bg-sage-50 flex items-center justify-center text-sage-500 flex-shrink-0 mt-0.5">
                    {item.icon}
                  </div>
                  <div>
                    <div className="font-body text-charcoal text-[13px] font-medium">{item.label}</div>
                    <div className="font-body text-charcoal/38 text-[11px] mt-0.5">{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  )
}

// ─────────────────────────────────────────────
// PROCESS
// ─────────────────────────────────────────────

function Process() {
  return (
    <section className="py-40 bg-ivory relative overflow-hidden">
      {/* Concentric rings */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full border border-sage-100/80 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] rounded-full border border-sage-100/80 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="text-center mb-24">
          <FadeUp>
            <div className="flex items-center justify-center gap-4 mb-5">
              <div className="w-7 h-px bg-gold/70" />
              <span className="font-body text-gold text-[10px] tracking-[0.38em] uppercase">Comment procéder</span>
              <div className="w-7 h-px bg-gold/70" />
            </div>
            <h2 className="font-heading text-charcoal" style={{ fontSize: 'clamp(2.4rem, 5vw, 4.2rem)' }}>
              4 étapes simples
            </h2>
          </FadeUp>
        </div>

        <div className="relative">
          {/* Connector line */}
          <div
            className="hidden lg:block absolute h-px bg-gradient-to-r from-transparent via-sage-200 to-transparent"
            style={{ top: 48, left: '8%', right: '8%' }}
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {STEPS.map((step, i) => (
              <FadeUp key={step.number} delay={i * 0.1}>
                <div className={`group ${i % 2 === 1 ? 'lg:mt-16' : ''}`}>
                  {/* Circle */}
                  <div className="relative mb-8">
                    <div
                      className="w-24 h-24 rounded-full flex items-center justify-center"
                      style={{ background: i % 2 === 0 ? '#1a1f1a' : '#2d4f2e' }}
                    >
                      <span className="font-heading text-gold" style={{ fontSize: '1.55rem' }}>
                        {step.number}
                      </span>
                    </div>
                    <div className="absolute inset-0 rounded-full border-2 border-sage-200 scale-125 opacity-25 group-hover:opacity-50 transition-opacity duration-300" />
                    <div className="absolute inset-0 rounded-full border border-sage-200 scale-150 opacity-10 group-hover:opacity-25 transition-opacity duration-300" />
                  </div>
                  <h3 className="font-heading text-charcoal leading-tight mb-3" style={{ fontSize: '1.25rem' }}>
                    {step.title}
                  </h3>
                  <p className="font-body text-charcoal/50 text-[13px] leading-loose">{step.description}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>

        <FadeUp delay={0.4} className="text-center mt-24">
          <a
            href="#contact"
            className="group inline-flex items-center gap-4 bg-charcoal text-ivory font-body font-medium text-[13px] tracking-wide px-10 py-4 rounded-full transition-all duration-300 hover:bg-sage-900"
          >
            Commencer maintenant
            <svg
              className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-300"
              fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"
            >
              <path d="M4.5 12h15m0 0l-6.75-6.75M19.5 12l-6.75 6.75" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </FadeUp>
      </div>
    </section>
  )
}

// ─────────────────────────────────────────────
// CONTACT
// ─────────────────────────────────────────────

function Contact() {
  const [form, setForm] = useState({ nom: '', prenom: '', email: '', telephone: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))
  const handleSubmit = e => { e.preventDefault(); setSent(true) }

  const inputCls =
    'w-full bg-transparent border-b border-sage-700/45 focus:border-gold outline-none font-body text-ivory placeholder-sage-700/80 text-[14px] py-3 transition-colors duration-300'

  return (
    <section
      id="contact"
      className="py-40 relative overflow-hidden grain"
      style={{ background: 'linear-gradient(155deg, #060d07 0%, #0e1a0f 45%, #152417 75%, #1d3c1f 100%)' }}
    >
      {/* Ambient */}
      <div
        className="absolute top-0 left-0 w-[700px] h-[700px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(201,169,110,0.055) 0%, transparent 65%)', transform: 'translate(-50%, -50%)' }}
      />
      <div
        className="absolute bottom-0 right-0 w-[900px] h-[900px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(90,128,86,0.08) 0%, transparent 65%)', transform: 'translate(45%, 45%)' }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 xl:gap-32">
          {/* Info */}
          <FadeUp>
            <SectionLabel light>Contact</SectionLabel>
            <h2
              className="font-heading text-ivory mb-8 leading-tight"
              style={{ fontSize: 'clamp(2.4rem, 5vw, 4.2rem)' }}
            >
              Parlons de<br />votre santé.
            </h2>
            <p className="font-body text-sage-500 leading-loose max-w-[280px] mb-16 text-[14px]">
              Notre équipe est disponible pour répondre à vos questions et organiser votre première séance à domicile.
            </p>

            <div className="space-y-7">
              {[
                {
                  label: 'Téléphone',
                  value: '+32 2 374 20 73',
                  href: 'tel:+3223742073',
                  icon: (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                      <path d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  ),
                },
                {
                  label: 'Email',
                  value: 'contact@kinechezvous.be',
                  href: 'mailto:contact@kinechezvous.be',
                  icon: (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                      <path d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  ),
                },
                {
                  label: 'Adresse',
                  value: 'Rue du Belvédère 27, 1050 Ixelles',
                  href: null,
                  icon: (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                      <path d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  ),
                },
              ].map(item => (
                <div key={item.label} className="flex items-start gap-4">
                  <div
                    className="w-9 h-9 rounded-xl border border-sage-800/70 flex items-center justify-center text-gold flex-shrink-0 mt-0.5"
                    style={{ background: 'rgba(201,169,110,0.07)' }}
                  >
                    {item.icon}
                  </div>
                  <div>
                    <div className="font-body text-sage-600/80 text-[10px] tracking-[0.28em] uppercase mb-1.5">
                      {item.label}
                    </div>
                    {item.href ? (
                      <a href={item.href} className="font-body text-ivory/85 hover:text-gold transition-colors text-[14px]">
                        {item.value}
                      </a>
                    ) : (
                      <div className="font-body text-ivory/85 text-[14px]">{item.value}</div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </FadeUp>

          {/* Form */}
          <FadeUp delay={0.15}>
            <div
              className="rounded-3xl p-8 lg:p-10 border border-sage-800/50"
              style={{ background: 'rgba(14,26,15,0.7)', backdropFilter: 'blur(14px)' }}
            >
              {sent ? (
                <motion.div
                  className="flex flex-col items-center justify-center py-16 text-center"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55 }}
                >
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center mb-6 border border-gold/25"
                    style={{ background: 'rgba(201,169,110,0.1)' }}
                  >
                    <svg className="w-7 h-7 text-gold" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                      <path d="M4.5 12.75l6 6 9-13.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <h3 className="font-heading text-ivory text-2xl mb-3">Message envoyé !</h3>
                  <p className="font-body text-sage-500 max-w-xs leading-loose text-[14px]">
                    Nous vous recontacterons dans les plus brefs délais.
                  </p>
                  <button
                    onClick={() => { setSent(false); setForm({ nom: '', prenom: '', email: '', telephone: '', message: '' }) }}
                    className="mt-10 font-body text-[13px] text-gold/60 hover:text-gold transition-colors"
                  >
                    Envoyer un autre message →
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-8">
                  <div className="grid grid-cols-2 gap-6">
                    {[
                      { name: 'nom',    label: 'Nom',    placeholder: 'Dupont' },
                      { name: 'prenom', label: 'Prénom', placeholder: 'Marie'  },
                    ].map(f => (
                      <div key={f.name}>
                        <label className="font-body text-sage-600/70 text-[10px] tracking-[0.28em] uppercase block mb-3">
                          {f.label}
                        </label>
                        <input
                          name={f.name}
                          value={form[f.name]}
                          onChange={handleChange}
                          required
                          placeholder={f.placeholder}
                          className={inputCls}
                        />
                      </div>
                    ))}
                  </div>

                  {[
                    { name: 'email',     label: 'E-mail',    placeholder: 'marie.dupont@email.com', type: 'email', required: true  },
                    { name: 'telephone', label: 'Téléphone', placeholder: '+32 4XX XX XX XX',       type: 'tel',   required: false },
                  ].map(f => (
                    <div key={f.name}>
                      <label className="font-body text-sage-600/70 text-[10px] tracking-[0.28em] uppercase block mb-3">
                        {f.label}
                      </label>
                      <input
                        name={f.name}
                        type={f.type}
                        value={form[f.name]}
                        onChange={handleChange}
                        required={f.required}
                        placeholder={f.placeholder}
                        className={inputCls}
                      />
                    </div>
                  ))}

                  <div>
                    <label className="font-body text-sage-600/70 text-[10px] tracking-[0.28em] uppercase block mb-3">
                      Message
                    </label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      required
                      rows={4}
                      placeholder="Décrivez votre situation..."
                      className={`${inputCls} resize-none`}
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-gold hover:bg-gold/90 text-charcoal font-body font-semibold text-[11px] tracking-[0.2em] uppercase py-4 rounded-2xl transition-all duration-300 hover:shadow-lg hover:shadow-gold/15"
                  >
                    Envoyer le message
                  </button>
                </form>
              )}
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  )
}

// ─────────────────────────────────────────────
// FOOTER
// ─────────────────────────────────────────────

function Footer() {
  const links = [
    { href: '#about',       label: 'À propos'    },
    { href: '#specialties', label: 'Spécialités' },
    { href: '#services',    label: 'Services'    },
    { href: '#team',        label: 'Équipe'      },
    { href: '#zone',        label: 'Zone'        },
    { href: '#contact',     label: 'Contact'     },
  ]

  return (
    <footer style={{ background: '#040a05' }}>
      {/* Top */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16 grid md:grid-cols-3 gap-12 border-b border-sage-900/80">
        {/* Brand */}
        <div>
          <img
            src="https://d1a9rdrdxa9czd.cloudfront.net/kcv-main-logo.svg"
            alt="Kinéchezvous"
            className="h-7 w-auto opacity-50 mb-5"
            onError={e => {
              e.currentTarget.style.display = 'none'
              e.currentTarget.nextElementSibling.style.display = 'block'
            }}
          />
          <span className="font-heading text-ivory/50 text-base mb-5" style={{ display: 'none' }}>
            Kinéchezvous
          </span>
          <p className="font-body text-sage-800 text-[12px] leading-relaxed max-w-[190px]">
            Votre kinésithérapeute à domicile sur Bruxelles.
          </p>
        </div>

        {/* Nav */}
        <div>
          <div className="font-body text-sage-700 text-[10px] tracking-[0.3em] uppercase mb-5">Navigation</div>
          <div className="grid grid-cols-2 gap-1.5">
            {links.map(l => (
              <a
                key={l.href}
                href={l.href}
                className="font-body text-sage-800 text-[13px] hover:text-ivory transition-colors py-1"
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>

        {/* Contact */}
        <div>
          <div className="font-body text-sage-700 text-[10px] tracking-[0.3em] uppercase mb-5">Contact</div>
          <div className="space-y-3">
            <a href="tel:+3223742073" className="font-body text-sage-800 text-[13px] hover:text-ivory transition-colors block">
              +32 2 374 20 73
            </a>
            <a href="mailto:contact@kinechezvous.be" className="font-body text-sage-800 text-[13px] hover:text-ivory transition-colors block">
              contact@kinechezvous.be
            </a>
            <div className="font-body text-sage-800 text-[13px] leading-relaxed">
              Rue du Belvédère 27<br />1050 Ixelles, Bruxelles
            </div>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="font-body text-sage-900 text-[11px]">
          © {new Date().getFullYear()} Kinéchezvous. Tous droits réservés.
        </div>
        <div className="font-body text-sage-900 text-[11px]">
          Kinésithérapie à domicile · Bruxelles
        </div>
      </div>
    </footer>
  )
}

// ─────────────────────────────────────────────
// APP
// ─────────────────────────────────────────────

export default function App() {
  return (
    <div className="font-body bg-ivory text-charcoal overflow-x-hidden">
      <Navbar />
      <Hero />
      <About />
      <Specialties />
      <Services />
      <Team />
      <Partners />
      <Zone />
      <Process />
      <Contact />
      <Footer />
    </div>
  )
}
