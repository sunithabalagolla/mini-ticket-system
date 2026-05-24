'use client';

import { useEffect, useState, useCallback } from 'react';
import Link from 'next/link';
import ErrorState from '@/components/ErrorState';
import type { DashboardStats, Ticket } from '@/types';

/* ── Stat card ────────────────────────────────────────── */
interface StatCardProps {
  label: string;
  value: number;
  icon: React.ReactNode;
  gradient: string;
  delay: string;
}

function StatCard({ label, value, icon, gradient, delay }: StatCardProps) {
  return (
    <div className={`stat-card anim-up ${delay}`}>
      {/* Tinted glow background */}
      <div className="stat-card-glow" style={{ background: gradient }} />

      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '1rem' }}>
        <div>
          <p style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-2)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{label}</p>
          <p style={{ fontSize: '2.25rem', fontWeight: 800, color: 'var(--text)', letterSpacing: '-0.04em', lineHeight: 1.1, marginTop: '0.25rem' }}>{value}</p>
        </div>
        <div style={{
          width: 42, height: 42, borderRadius: 10,
          background: gradient,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          flexShrink: 0, opacity: 0.9,
        }}>
          {icon}
        </div>
      </div>
    </div>
  );
}

/* ── Status progress row ─────────────────────────────── */
function StatusRow({ label, count, total, color }: { label: string; count: number; total: number; color: string }) {
  const pct = total > 0 ? Math.round((count / total) * 100) : 0;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{ fontSize: '0.85rem', color: 'var(--text-2)', fontWeight: 500 }}>{label}</span>
        <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text)' }}>
          {count} <span style={{ color: 'var(--text-3)', fontWeight: 400 }}>({pct}%)</span>
        </span>
      </div>
      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${pct}%`, background: color }} />
      </div>
    </div>
  );
}

/* ── Priority dot ────────────────────────────────────── */
const priorityDot: Record<string, string> = { High: '#ef4444', Medium: '#f59e0b', Low: '#10b981' };
const statusBg: Record<string, string> = {
  Open: 'rgba(59,130,246,0.1)', 'In Progress': 'rgba(245,158,11,0.1)', Closed: 'rgba(16,185,129,0.1)',
};
const statusColor: Record<string, string> = { Open: '#3b82f6', 'In Progress': '#f59e0b', Closed: '#10b981' };

/* ── Main page ───────────────────────────────────────── */
export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [recent, setRecent] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [userName, setUserName] = useState('');

  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [meRes, statsRes, ticketsRes] = await Promise.all([
        fetch('/api/auth/me'),
        fetch('/api/tickets/stats'),
        fetch('/api/tickets?limit=6'),
      ]);
      if (!statsRes.ok || !ticketsRes.ok) throw new Error('Failed to load data');
      const me = await meRes.json();
      const statsData = await statsRes.json();
      const ticketsData = await ticketsRes.json();
      setUserName(me.user?.name?.split(' ')[0] ?? '');
      setStats(statsData);
      setRecent(ticketsData.tickets ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load dashboard');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchData(); }, [fetchData]);

  /* ── Loading skeleton ── */
  if (loading) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <div className="anim-shimmer" style={{ height: 36, width: 280, borderRadius: 'var(--r)' }} />
          <div className="anim-shimmer" style={{ height: 20, width: 220, borderRadius: 'var(--r)' }} />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem' }}>
          {[...Array(4)].map((_, i) => (
            <div key={i} className="anim-shimmer" style={{ height: 100, borderRadius: 'var(--r-lg)' }} />
          ))}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <div className="anim-shimmer" style={{ height: 260, borderRadius: 'var(--r-lg)' }} />
          <div className="anim-shimmer" style={{ height: 260, borderRadius: 'var(--r-lg)' }} />
        </div>
      </div>
    );
  }

  if (error) return <ErrorState message={error} onRetry={fetchData} />;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', maxWidth: 1080 }}>

      {/* ── Hero header ── */}
      <div className="anim-fade" style={{
        borderRadius: 'var(--r-xl)',
        background: 'linear-gradient(135deg, var(--brand) 0%, var(--brand-2) 60%, #0ea5e9 100%)',
        padding: '2rem 2.25rem',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Decorative ring */}
        <div style={{
          position: 'absolute', top: '-60px', right: '-60px',
          width: 240, height: 240,
          borderRadius: '50%',
          border: '40px solid rgba(255,255,255,0.06)',
          pointerEvents: 'none',
        }} />
        <div style={{
          position: 'absolute', bottom: '-40px', right: '80px',
          width: 160, height: 160,
          borderRadius: '50%',
          border: '30px solid rgba(255,255,255,0.04)',
          pointerEvents: 'none',
        }} />

        <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.875rem', fontWeight: 500 }}>
              {greeting}{userName ? `, ${userName}` : ''} 👋
            </p>
            <h1 style={{ color: '#fff', fontSize: '1.75rem', fontWeight: 800, letterSpacing: '-0.03em', marginTop: '0.2rem', lineHeight: 1.2 }}>
              Here&apos;s your overview
            </h1>
            <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.875rem', marginTop: '0.25rem' }}>
              {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
            </p>
          </div>
          <Link
            href="/tickets/new"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
              padding: '0.6rem 1.25rem',
              borderRadius: 'var(--r)',
              background: 'rgba(255,255,255,0.15)',
              border: '1px solid rgba(255,255,255,0.25)',
              color: '#fff',
              fontWeight: 600,
              fontSize: '0.875rem',
              textDecoration: 'none',
              backdropFilter: 'blur(8px)',
              transition: 'background var(--t)',
            }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M12 5v14M5 12h14"/></svg>
            New Ticket
          </Link>
        </div>
      </div>

      {/* ── Stats grid ── */}
      {stats && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }} className="lg:grid-cols-4">
          <StatCard
            label="Total Tickets"
            value={stats.total}
            gradient="linear-gradient(135deg, #4f46e5, #7c3aed)"
            delay="d-100"
            icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="white"><path d="M20 12V22H4V12M22 7H2v5h20V7zM12 22V7M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7zM12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/></svg>}
          />
          <StatCard
            label="Open"
            value={stats.open}
            gradient="linear-gradient(135deg, #3b82f6, #6366f1)"
            delay="d-200"
            icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>}
          />
          <StatCard
            label="In Progress"
            value={stats.inProgress}
            gradient="linear-gradient(135deg, #f59e0b, #ef4444)"
            delay="d-300"
            icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>}
          />
          <StatCard
            label="Closed"
            value={stats.closed}
            gradient="linear-gradient(135deg, #10b981, #059669)"
            delay="d-400"
            icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>}
          />
        </div>
      )}

      {/* ── Two-column section ── */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1.25rem' }} className="lg:grid-cols-5">

        {/* Status breakdown */}
        {stats && (
          <div className="tf-card anim-up d-200" style={{ padding: '1.5rem', gridColumn: 'span 2' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
              <h2 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text)' }}>Status Breakdown</h2>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-3)', background: 'var(--bg-muted)', padding: '2px 10px', borderRadius: 99, border: '1px solid var(--border)' }}>
                {stats.total} total
              </span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
              <StatusRow label="Open" count={stats.open} total={stats.total} color="var(--c-open)" />
              <StatusRow label="In Progress" count={stats.inProgress} total={stats.total} color="var(--c-prog)" />
              <StatusRow label="Closed" count={stats.closed} total={stats.total} color="var(--c-done)" />
            </div>

            {stats.total > 0 && (
              <div style={{ marginTop: '1.5rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                {[
                  { label: 'Open rate', val: `${Math.round((stats.open / stats.total) * 100)}%`, color: 'var(--c-open)' },
                  { label: 'Resolution', val: `${Math.round((stats.closed / stats.total) * 100)}%`, color: 'var(--c-done)' },
                ].map((m) => (
                  <div key={m.label} style={{ flex: 1, minWidth: 90, background: 'var(--bg-muted)', borderRadius: 'var(--r)', padding: '0.75rem', border: '1px solid var(--border)' }}>
                    <p style={{ fontSize: '0.7rem', color: 'var(--text-3)', marginBottom: 3 }}>{m.label}</p>
                    <p style={{ fontSize: '1.3rem', fontWeight: 800, color: m.color }}>{m.val}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Recent tickets */}
        <div className="tf-card anim-up d-300" style={{ padding: '1.5rem', gridColumn: 'span 3' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
            <h2 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text)' }}>Recent Tickets</h2>
            <Link href="/tickets" style={{ fontSize: '0.78rem', color: 'var(--brand)', fontWeight: 600, textDecoration: 'none' }}>
              View all →
            </Link>
          </div>

          {recent.length === 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '2rem', textAlign: 'center' }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>📋</div>
              <p style={{ color: 'var(--text-2)', fontSize: '0.875rem', marginBottom: '1rem' }}>No tickets yet</p>
              <Link href="/tickets/new" style={{ fontSize: '0.82rem', color: 'var(--brand)', fontWeight: 600, textDecoration: 'none' }}>
                Create your first ticket →
              </Link>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.125rem' }}>
              {recent.map((t, i) => (
                <Link
                  key={t._id}
                  href={`/tickets/${t._id}`}
                  className={`anim-up d-${(i + 1) * 100}`}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                    padding: '0.75rem',
                    borderRadius: 'var(--r)',
                    textDecoration: 'none',
                    transition: 'background var(--t)',
                    background: 'transparent',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--bg-hover)')}
                  onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                >
                  {/* Priority dot */}
                  <span style={{
                    width: 8, height: 8, borderRadius: '50%', flexShrink: 0,
                    background: priorityDot[t.priority] ?? '#9090b0',
                    boxShadow: `0 0 6px ${priorityDot[t.priority] ?? '#9090b0'}88`,
                  }} />

                  {/* Title */}
                  <span className="line-clamp-1" style={{ flex: 1, fontSize: '0.875rem', fontWeight: 500, color: 'var(--text)' }}>
                    {t.title}
                  </span>

                  {/* Status badge */}
                  <span style={{
                    fontSize: '0.68rem', fontWeight: 600, padding: '2px 8px',
                    borderRadius: 99, flexShrink: 0,
                    background: statusBg[t.status] ?? 'var(--bg-muted)',
                    color: statusColor[t.status] ?? 'var(--text-2)',
                  }}>
                    {t.status}
                  </span>

                  {/* Date */}
                  <span style={{ fontSize: '0.72rem', color: 'var(--text-3)', flexShrink: 0, minWidth: 64, textAlign: 'right' }}>
                    {new Date(t.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                  </span>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
