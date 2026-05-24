import { NextRequest } from 'next/server';
import { cookies } from 'next/headers';
import { verifyToken } from '@/lib/auth';
import { connectDB } from '@/lib/db';
import { Ticket } from '@/models/Ticket';

type Context = { params: Promise<{ id: string }> };

async function getUser() {
  const cookieStore = await cookies();
  const token = cookieStore.get('auth_token')?.value;
  if (!token) return null;
  try {
    return verifyToken(token);
  } catch {
    return null;
  }
}

export async function POST(request: NextRequest, { params }: Context) {
  const user = await getUser();
  if (!user) return Response.json({ error: 'Unauthorized' }, { status: 401 });

  const { id } = await params;
  const { action } = await request.json();

  if (!action?.trim()) {
    return Response.json({ error: 'Action is required' }, { status: 400 });
  }

  try {
    await connectDB();
    const ticket = await Ticket.findByIdAndUpdate(
      id,
      { $push: { activity: { action: action.trim(), user: user.name, timestamp: new Date() } } },
      { new: true }
    ).lean();

    if (!ticket) return Response.json({ error: 'Ticket not found' }, { status: 404 });
    return Response.json({ activity: ticket.activity });
  } catch (err) {
    console.error('[activity POST]', err);
    return Response.json({ error: 'Failed to add activity' }, { status: 500 });
  }
}
