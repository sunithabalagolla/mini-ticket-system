import { NextRequest } from 'next/server';
import { cookies } from 'next/headers';
import { verifyToken } from '@/lib/auth';
import { connectDB } from '@/lib/db';
import { Ticket } from '@/models/Ticket';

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

type ChaosMode = 'failure' | 'empty' | 'slow' | 'normal';

function pickChaos(): ChaosMode {
  const r = Math.random();
  if (r < 0.12) return 'failure';
  if (r < 0.22) return 'empty';
  if (r < 0.37) return 'slow';
  return 'normal';
}

export async function GET(request: NextRequest) {
  const user = await getUser();
  if (!user) return Response.json({ error: 'Unauthorized' }, { status: 401 });

  const chaos = pickChaos();

  if (chaos === 'failure') {
    return Response.json(
      { error: 'Internal server error. The server is temporarily unavailable. Please try again.' },
      { status: 500 }
    );
  }

  if (chaos === 'slow') {
    await new Promise((r) => setTimeout(r, 2000 + Math.random() * 2000));
  }

  if (chaos === 'empty') {
    return Response.json({ tickets: [], total: 0, page: 1, totalPages: 0 });
  }

  const { searchParams } = new URL(request.url);
  const page = Math.max(1, parseInt(searchParams.get('page') ?? '1'));
  const limit = Math.min(20, Math.max(1, parseInt(searchParams.get('limit') ?? '10')));
  const status = searchParams.get('status');
  const priority = searchParams.get('priority');
  const search = searchParams.get('search')?.trim();

  const query: Record<string, unknown> = {};
  if (status && status !== 'all') query.status = status;
  if (priority && priority !== 'all') query.priority = priority;
  if (search) {
    query.$or = [
      { title: { $regex: search, $options: 'i' } },
      { description: { $regex: search, $options: 'i' } },
      { category: { $regex: search, $options: 'i' } },
      { assignedTo: { $regex: search, $options: 'i' } },
    ];
  }

  try {
    await connectDB();
    const [tickets, total] = await Promise.all([
      Ticket.find(query)
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),
      Ticket.countDocuments(query),
    ]);

    return Response.json({ tickets, total, page, totalPages: Math.ceil(total / limit) });
  } catch (err) {
    console.error('[tickets GET]', err);
    return Response.json({ error: 'Failed to fetch tickets' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  const user = await getUser();
  if (!user) return Response.json({ error: 'Unauthorized' }, { status: 401 });

  try {
    const { title, description, priority, category, assignedTo, status } = await request.json();

    if (!title?.trim() || !description?.trim() || !priority || !category?.trim()) {
      return Response.json(
        { error: 'Title, description, priority, and category are required' },
        { status: 400 }
      );
    }

    await connectDB();

    const ticket = await Ticket.create({
      title: title.trim(),
      description: description.trim(),
      priority,
      category: category.trim(),
      assignedTo: assignedTo?.trim() || '',
      status: status || 'Open',
      createdBy: user.name,
      activity: [{ action: 'Ticket created', user: user.name, timestamp: new Date() }],
    });

    return Response.json({ ticket }, { status: 201 });
  } catch (err) {
    console.error('[tickets POST]', err);
    return Response.json({ error: 'Failed to create ticket' }, { status: 500 });
  }
}
