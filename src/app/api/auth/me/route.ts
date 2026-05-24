import { cookies } from 'next/headers';
import { verifyToken } from '@/lib/auth';

export async function GET() {
  const cookieStore = await cookies();
  const token = cookieStore.get('auth_token')?.value;

  if (!token) return Response.json({ error: 'Unauthorized' }, { status: 401 });

  try {
    const user = verifyToken(token);
    return Response.json({ user });
  } catch {
    return Response.json({ error: 'Invalid token' }, { status: 401 });
  }
}
