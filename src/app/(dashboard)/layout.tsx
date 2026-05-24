import { redirect } from 'next/navigation';
import { cookies } from 'next/headers';
import { verifyToken } from '@/lib/auth';
import Sidebar from '@/components/Sidebar';

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const cookieStore = await cookies();
  const token = cookieStore.get('auth_token')?.value;
  if (!token) redirect('/login');

  let user: { id: string; name: string; email: string };
  try {
    user = verifyToken(token);
  } catch {
    redirect('/login');
  }

  return (
    <div style={{ display: 'flex', height: '100vh', overflow: 'hidden', background: 'var(--bg)' }}>
      <Sidebar user={user} />

      {/* Main scroll area */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        {/* Spacer for mobile header */}
        <div className="md:hidden" style={{ height: 56, flexShrink: 0 }} />
        <main style={{ flex: 1, overflowY: 'auto', padding: '2rem 1.5rem' }} className="md:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
