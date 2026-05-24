'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

const STEPS = ['Account', 'Security'];

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(0);

  function set(k: keyof typeof form, v: string) {
    setForm((f) => ({ ...f, [k]: v }));
  }

  function nextStep(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) return;
    setStep(1);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    if (form.password !== form.confirm) { setError('Passwords do not match'); return; }
    if (form.password.length < 6) { setError('Password must be at least 6 characters'); return; }
    setLoading(true);
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: form.name, email: form.email, password: form.password }),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error || 'Registration failed'); return; }
      router.push('/dashboard');
      router.refresh();
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  const iconStyle: React.CSSProperties = {
    position: 'absolute', left: '0.75rem', top: '50%',
    transform: 'translateY(-50%)', color: 'var(--text-3)', pointerEvents: 'none',
  };

  return (
    <div className="anim-up" style={{ width: '100%', maxWidth: 420 }}>

      {/* Header */}
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.85rem', fontWeight: 800, color: 'var(--text)', letterSpacing: '-0.03em', lineHeight: 1.15 }}>
          Create your account
        </h1>
        <p style={{ marginTop: '0.4rem', color: 'var(--text-2)', fontSize: '0.9rem' }}>
          Get started with TicketFlow for free
        </p>
      </div>

      {/* Step indicator */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
        {STEPS.map((s, i) => (
          <div key={s} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <div style={{
              width: 26, height: 26, borderRadius: '50%',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '0.75rem', fontWeight: 700,
              background: i <= step ? 'var(--brand)' : 'var(--bg-muted)',
              color: i <= step ? '#fff' : 'var(--text-3)',
              border: `1px solid ${i <= step ? 'var(--brand)' : 'var(--border)'}`,
              transition: 'all var(--t-med)',
            }}>
              {i < step ? (
                <svg width="11" height="11" viewBox="0 0 12 12" fill="none">
                  <path d="M2 6l3 3 5-5" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              ) : i + 1}
            </div>
            <span style={{ fontSize: '0.8rem', fontWeight: 600, color: i <= step ? 'var(--text)' : 'var(--text-3)' }}>{s}</span>
            {i < STEPS.length - 1 && (
              <div style={{ width: 28, height: 1, background: i < step ? 'var(--brand)' : 'var(--border)', transition: 'background var(--t-med)', margin: '0 0.25rem' }} />
            )}
          </div>
        ))}
      </div>

      {/* Card */}
      <div className="tf-card" style={{ padding: '1.75rem' }}>

        {/* Error */}
        {error && (
          <div className="anim-up" style={{
            marginBottom: '1.25rem',
            padding: '0.75rem 1rem',
            borderRadius: 'var(--r)',
            background: 'rgba(239,68,68,0.08)',
            border: '1px solid rgba(239,68,68,0.25)',
            color: '#ef4444',
            fontSize: '0.85rem',
            display: 'flex', alignItems: 'center', gap: '0.5rem',
          }}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
            </svg>
            {error}
          </div>
        )}

        {/* Step 0 — Profile */}
        {step === 0 && (
          <form key="step0" onSubmit={nextStep} className="anim-up" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-2)', marginBottom: '0.4rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Full name</label>
              <div style={{ position: 'relative' }}>
                <span style={iconStyle}>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
                  </svg>
                </span>
                <input
                  type="text"
                  required
                  autoComplete="name"
                  value={form.name}
                  onChange={(e) => set('name', e.target.value)}
                  className="tf-input"
                  style={{ paddingLeft: '2.4rem' }}
                  placeholder="Jane Smith"
                />
              </div>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-2)', marginBottom: '0.4rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Work email</label>
              <div style={{ position: 'relative' }}>
                <span style={iconStyle}>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
                  </svg>
                </span>
                <input
                  type="email"
                  required
                  autoComplete="email"
                  value={form.email}
                  onChange={(e) => set('email', e.target.value)}
                  className="tf-input"
                  style={{ paddingLeft: '2.4rem' }}
                  placeholder="jane@company.com"
                />
              </div>
            </div>

            <button type="submit" className="btn-brand" style={{ marginTop: '0.5rem', height: 44, fontSize: '0.9rem' }}>
              <span>Continue →</span>
            </button>
          </form>
        )}

        {/* Step 1 — Security */}
        {step === 1 && (
          <form key="step1" onSubmit={handleSubmit} className="anim-up" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-2)', marginBottom: '0.4rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                Password <span style={{ color: 'var(--text-3)', fontWeight: 400 }}>— min. 6 characters</span>
              </label>
              <div style={{ position: 'relative' }}>
                <span style={iconStyle}>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                  </svg>
                </span>
                <input
                  type="password"
                  required
                  minLength={6}
                  autoComplete="new-password"
                  value={form.password}
                  onChange={(e) => set('password', e.target.value)}
                  className="tf-input"
                  style={{ paddingLeft: '2.4rem' }}
                  placeholder="••••••••••"
                />
              </div>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-2)', marginBottom: '0.4rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Confirm password</label>
              <div style={{ position: 'relative' }}>
                <span style={iconStyle}>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>
                  </svg>
                </span>
                <input
                  type="password"
                  required
                  autoComplete="new-password"
                  value={form.confirm}
                  onChange={(e) => set('confirm', e.target.value)}
                  className="tf-input"
                  style={{ paddingLeft: '2.4rem' }}
                  placeholder="••••••••••"
                />
              </div>
            </div>

            <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.5rem' }}>
              <button
                type="button"
                onClick={() => setStep(0)}
                style={{
                  flex: '0 0 auto',
                  height: 44,
                  padding: '0 1.25rem',
                  borderRadius: 'var(--r)',
                  border: '1px solid var(--border)',
                  background: 'var(--bg-muted)',
                  color: 'var(--text-2)',
                  fontSize: '0.875rem',
                  fontWeight: 500,
                  cursor: 'pointer',
                  transition: 'background var(--t)',
                }}
              >
                ← Back
              </button>
              <button type="submit" disabled={loading} className="btn-brand" style={{ flex: 1, height: 44, fontSize: '0.9rem' }}>
                <span>{loading ? 'Creating account…' : 'Create account'}</span>
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Footer */}
      <p style={{ marginTop: '1.25rem', textAlign: 'center', fontSize: '0.875rem', color: 'var(--text-2)' }}>
        Already have an account?{' '}
        <Link href="/login" style={{ color: 'var(--brand)', fontWeight: 600, textDecoration: 'none' }}>
          Sign in →
        </Link>
      </p>
    </div>
  );
}
