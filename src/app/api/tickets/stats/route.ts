import { cookies } from 'next/headers';
import { verifyToken } from '@/lib/auth';
import { connectDB } from '@/lib/db';
import { Ticket } from '@/models/Ticket';

export async function GET() {
  const cookieStore = await cookies();
  const token = cookieStore.get('auth_token')?.value;
  if (!token) return Response.json({ error: 'Unauthorized' }, { status: 401 });

  try {
    verifyToken(token);
  } catch {
    return Response.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    await connectDB();
    const [total, open, inProgress, closed] = await Promise.all([
      Ticket.countDocuments(),
      Ticket.countDocuments({ status: 'Open' }),
      Ticket.countDocuments({ status: 'In Progress' }),
      Ticket.countDocuments({ status: 'Closed' }),
    ]);
    return Response.json({ total, open, inProgress, closed });
  } catch (err) {
    console.error('[stats]', err);
    return Response.json({ error: 'Failed to fetch stats' }, { status: 500 });
  }
}
