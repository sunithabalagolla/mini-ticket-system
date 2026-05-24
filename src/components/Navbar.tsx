'use client';

import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { useState } from 'react';

interface NavbarProps {
  user: { name: string; email: string };
}

export default function Navbar({ user }: NavbarProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [loggingOut, setLoggingOut] = useState(false);

  async function handleLogout() {
    setLoggingOut(true);
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/login');
    router.refresh();
  }

  function navClass(href: string) {
    const active = pathname === href || pathname.startsWith(href + '/');
    return `px-3 py-2 rounded-md text-sm font-medium transition-colors ${
      active ? 'bg-indigo-700 text-white' : 'text-indigo-100 hover:bg-indigo-700 hover:text-white'
    }`;
  }

  return (
    <nav className="bg-indigo-600 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-6">
            <Link href="/dashboard" className="text-white font-bold text-xl tracking-tight">
              TicketFlow
            </Link>
            <div className="hidden sm:flex gap-1">
              <Link href="/dashboard" className={navClass('/dashboard')}>
                Dashboard
              </Link>
              <Link href="/tickets" className={navClass('/tickets')}>
                Tickets
              </Link>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex flex-col items-end">
              <span className="text-white text-sm font-medium leading-none">{user.name}</span>
              <span className="text-indigo-200 text-xs mt-0.5">{user.email}</span>
            </div>
            <button
              onClick={handleLogout}
              disabled={loggingOut}
              className="px-3 py-1.5 text-sm bg-white/10 text-white rounded-md hover:bg-white/20 disabled:opacity-50 transition-colors border border-white/20"
            >
              {loggingOut ? 'Signing out…' : 'Sign out'}
            </button>
          </div>
        </div>

        {/* Mobile nav */}
        <div className="sm:hidden flex gap-1 pb-2">
          <Link href="/dashboard" className={navClass('/dashboard')}>
            Dashboard
          </Link>
          <Link href="/tickets" className={navClass('/tickets')}>
            Tickets
          </Link>
        </div>
      </div>
    </nav>
  );
}
