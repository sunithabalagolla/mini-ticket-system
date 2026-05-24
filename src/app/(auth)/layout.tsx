import Link from 'next/link';

/* Floating ticket card data for the hero panel */
const floatingTickets = [
  {
    id: 1,
    cls: 'anim-float-a',
    style: { top: '16%', left: '6%', animationDelay: '0s' },
    dot: '#ef4444',
    label: 'Critical · Bug',
    title: 'Payment gateway timeout on checkout',
    sub: 'Assigned · Alex Chen',
  },
  {
    id: 2,
    cls: 'anim-float-b',
    style: { top: '42%', right: '5%', animationDelay: '-3.5s' },
    dot: '#f59e0b',
    label: 'Medium · Feature',
    title: 'Export reports as PDF or CSV',
    sub: 'In Progress · 2 comments',
  },
  {
    id: 3,
    cls: 'anim-float-c',
    style: { bottom: '22%', left: '14%', animationDelay: '-1.8s' },
    dot: '#10b981',
    label: 'Closed · Support',
    title: 'Dashboard metrics not updating',
    sub: '✓ Resolved · 4h ago',
  },
];

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg)' }}>

      {/* ── Left hero panel (hidden on mobile) ── */}
      <div
        className="auth-hero hidden lg:flex"
        style={{ width: '46%', flexShrink: 0 }}
      >
        {/* Grid overlay */}
        <div className="auth-hero-grid" />

        {/* Glow orbs */}
        <div className="auth-orb" style={{ width: 400, height: 400, top: '-80px', left: '-100px', background: 'radial-gradient(circle, rgba(99,102,241,0.35) 0%, transparent 70%)' }} />
        <div className="auth-orb" style={{ width: 300, height: 300, bottom: '-60px', right: '-60px', background: 'radial-gradient(circle, rgba(124,58,237,0.3) 0%, transparent 70%)' }} />
        <div className="auth-orb" style={{ width: 200, height: 200, top: '45%', right: '20%', background: 'radial-gradient(circle, rgba(6,182,212,0.18) 0%, transparent 70%)' }} />

        {/* Floating ticket cards */}
        {floatingTickets.map((t) => (
          <div key={t.id} className={`tkt-float ${t.cls}`} style={t.style}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
              <span style={{ width: 7, height: 7, borderRadius: '50%', background: t.dot, flexShrink: 0, boxShadow: `0 0 6px ${t.dot}` }} />
              <span style={{ fontSize: '0.68rem', fontWeight: 600, opacity: 0.6, textTransform: 'uppercase', letterSpacing: '0.06em' }}>{t.label}</span>
            </div>
            <p style={{ fontSize: '0.82rem', fontWeight: 600, lineHeight: 1.35, marginBottom: 6 }}>{t.title}</p>
            <p style={{ fontSize: '0.7rem', opacity: 0.45 }}>{t.sub}</p>
          </div>
        ))}

        {/* Hero content */}
        <div style={{ position: 'relative', zIndex: 10, display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between' }}>

          {/* Logo */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{
              width: 36, height: 36, borderRadius: 9,
              background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 4px 16px rgba(99,102,241,0.45)',
            }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
                <path d="M20 12V22H4V12M22 7H2v5h20V7zM12 22V7M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7zM12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/>
              </svg>
            </div>
            <span style={{ color: '#fff', fontWeight: 700, fontSize: '1.1rem', letterSpacing: '-0.01em' }}>TicketFlow</span>
          </div>

          {/* Headline */}
          <div>
            <h1 style={{ fontSize: '2.4rem', fontWeight: 800, lineHeight: 1.15, letterSpacing: '-0.03em', color: '#fff', marginBottom: '1rem' }}>
              Resolve issues faster,{' '}
              <span style={{
                background: 'linear-gradient(135deg, #818cf8 0%, #c084fc 50%, #67e8f9 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}>
                ship with confidence.
              </span>
            </h1>
            <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.95rem', lineHeight: 1.65, maxWidth: 360 }}>
              The ticket management platform built for modern engineering teams — track, assign, and resolve with zero friction.
            </p>

            <ul style={{ marginTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
              {['Real-time collaboration across teams', 'Smart priority routing & SLA tracking', 'Activity timelines on every ticket'].map((f) => (
                <li key={f} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'rgba(255,255,255,0.72)', fontSize: '0.875rem' }}>
                  <span style={{ width: 18, height: 18, borderRadius: '50%', background: 'rgba(99,102,241,0.35)', border: '1px solid rgba(99,102,241,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <svg width="9" height="9" viewBox="0 0 12 12" fill="none">
                      <path d="M2 6l3 3 5-5" stroke="#818cf8" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </span>
                  {f}
                </li>
              ))}
            </ul>
          </div>

          {/* Social proof */}
          <div style={{ display: 'flex', gap: '2rem' }}>
            {[['10k+', 'Teams'], ['500k+', 'Tickets resolved'], ['99.9%', 'Uptime']].map(([n, l]) => (
              <div key={l}>
                <p style={{ color: '#fff', fontWeight: 800, fontSize: '1.4rem', letterSpacing: '-0.02em', lineHeight: 1 }}>{n}</p>
                <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.75rem', marginTop: 3 }}>{l}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Right form panel ── */}
      <main style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem 1.5rem',
        overflowY: 'auto',
        background: 'var(--bg)',
      }}>
        {/* Mobile logo */}
        <div className="lg:hidden" style={{ marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{
            width: 32, height: 32, borderRadius: 8,
            background: 'linear-gradient(135deg, var(--brand) 0%, var(--brand-2) 100%)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
              <path d="M20 12V22H4V12M22 7H2v5h20V7zM12 22V7M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7zM12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/>
            </svg>
          </div>
          <span style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--text)' }}>TicketFlow</span>
        </div>

        {children}

        <p style={{ marginTop: '2rem', fontSize: '0.75rem', color: 'var(--text-3)' }}>
          © {new Date().getFullYear()} TicketFlow · <Link href="#" style={{ color: 'var(--text-3)', textDecoration: 'none' }}>Privacy</Link> · <Link href="#" style={{ color: 'var(--text-3)', textDecoration: 'none' }}>Terms</Link>
        </p>
      </main>
    </div>
  );
}
