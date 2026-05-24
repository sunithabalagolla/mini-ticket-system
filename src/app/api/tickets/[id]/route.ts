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

export async function GET(_req: NextRequest, { params }: Context) {
  const user = await getUser();
  if (!user) return Response.json({ error: 'Unauthorized' }, { status: 401 });

  const { id } = await params;

  try {
    await connectDB();
    const ticket = await Ticket.findById(id).lean();
    if (!ticket) return Response.json({ error: 'Ticket not found' }, { status: 404 });
    return Response.json({ ticket });
  } catch (err) {
    console.error('[ticket GET]', err);
    return Response.json({ error: 'Failed to fetch ticket' }, { status: 500 });
  }
}

export async function PUT(request: NextRequest, { params }: Context) {
  const user = await getUser();
  if (!user) return Response.json({ error: 'Unauthorized' }, { status: 401 });

  const { id } = await params;
  const body = await request.json();

  try {
    await connectDB();
    const ticket = await Ticket.findById(id);
    if (!ticket) return Response.json({ error: 'Ticket not found' }, { status: 404 });

    const fields = ['title', 'description', 'priority', 'category', 'assignedTo', 'status'] as const;
    type TicketField = (typeof fields)[number];
    const changes: string[] = [];

    for (const field of fields) {
      const newVal = (body as Record<TicketField, unknown>)[field];
      const oldVal = (ticket as unknown as Record<TicketField, unknown>)[field];
      if (newVal !== undefined && String(newVal) !== String(oldVal)) {
        changes.push(`${field} changed to "${newVal}"`);
        (ticket as unknown as Record<TicketField, unknown>)[field] = newVal;
      }
    }

    if (changes.length > 0) {
      ticket.activity.push({
        action: changes.join('; '),
        user: user.name,
        timestamp: new Date(),
      });
    }

    await ticket.save();
    return Response.json({ ticket });
  } catch (err) {
    console.error('[ticket PUT]', err);
    return Response.json({ error: 'Failed to update ticket' }, { status: 500 });
  }
}

export async function DELETE(_req: NextRequest, { params }: Context) {
  const user = await getUser();
  if (!user) return Response.json({ error: 'Unauthorized' }, { status: 401 });

  const { id } = await params;

  try {
    await connectDB();
    const ticket = await Ticket.findByIdAndDelete(id);
    if (!ticket) return Response.json({ error: 'Ticket not found' }, { status: 404 });
    return Response.json({ success: true });
  } catch (err) {
    console.error('[ticket DELETE]', err);
    return Response.json({ error: 'Failed to delete ticket' }, { status: 500 });
  }
}
