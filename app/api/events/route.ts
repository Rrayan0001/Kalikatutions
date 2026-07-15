import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import fs from 'fs/promises';
import path from 'path';
import crypto from 'crypto';

interface CalendarEvent {
  id: string;
  src: string;
  title: string;
  date: string;
}

const DATA_FILE = path.join(process.cwd(), 'public', 'data', 'events.json');
const UPLOADS_DIR = path.join(process.cwd(), 'public', 'images', 'uploads');

async function ensureDirectoryExists(dir: string) {
  try {
    await fs.access(dir);
  } catch {
    await fs.mkdir(dir, { recursive: true });
  }
}

// Check admin status
async function verifyAdmin() {
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get('kalika_admin_session')?.value;
  if (!sessionCookie) return false;

  const expectedPasscode = process.env.ADMIN_PASSCODE || 'kalika123';
  const expectedHash = crypto.createHash('sha256').update(expectedPasscode).digest('hex');
  return sessionCookie === expectedHash;
}

// In-memory fallback database for serverless instances if KV is not set
let inMemoryEvents: CalendarEvent[] = [];

// Helper to fetch from Vercel KV
async function getEventsFromKV(): Promise<CalendarEvent[] | null> {
  const url = process.env.KV_REST_API_URL;
  const token = process.env.KV_REST_API_TOKEN;
  if (!url || !token) return null;

  try {
    const res = await fetch(`${url}/get/kalika_events`, {
      headers: { Authorization: `Bearer ${token}` },
      cache: 'no-store',
    });
    if (res.ok) {
      const data = await res.json();
      return data.result ? JSON.parse(data.result) : [];
    }
  } catch (err) {
    console.error('Failed to read from Vercel KV:', err);
  }
  return null;
}

// Helper to write to Vercel KV
async function writeEventsToKV(events: CalendarEvent[]): Promise<boolean> {
  const url = process.env.KV_REST_API_URL;
  const token = process.env.KV_REST_API_TOKEN;
  if (!url || !token) return false;

  try {
    const res = await fetch(`${url}/set/kalika_events`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(events),
    });
    return res.ok;
  } catch (err) {
    console.error('Failed to write to Vercel KV:', err);
  }
  return false;
}

export async function GET() {
  try {
    // 1. Try Vercel KV
    const kvEvents = await getEventsFromKV();
    if (kvEvents !== null) {
      return NextResponse.json(kvEvents);
    }

    // 2. Try Local Filesystem
    try {
      await ensureDirectoryExists(path.dirname(DATA_FILE));
      let data = '[]';
      try {
        data = await fs.readFile(DATA_FILE, 'utf8');
      } catch {
        await fs.writeFile(DATA_FILE, '[]');
      }
      const events: CalendarEvent[] = JSON.parse(data);
      return NextResponse.json(events);
    } catch (fsError) {
      console.warn('Local filesystem read failed, using in-memory database:', fsError);
      return NextResponse.json(inMemoryEvents);
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown database error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    if (!(await verifyAdmin())) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const formData = await request.formData();
    const file = formData.get('file') as File;
    const title = (formData.get('title') as string) || '';
    const date = (formData.get('date') as string) || '';

    if (!file) {
      return NextResponse.json({ error: 'No file uploaded' }, { status: 400 });
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    let imageSrc = '';
    let writeToFsSuccess = false;

    // Try saving to local filesystem first
    try {
      await ensureDirectoryExists(UPLOADS_DIR);
      const fileExtension = path.extname(file.name) || '.png';
      const timestamp = Date.now();
      const cleanFileName = `${timestamp}${fileExtension}`;
      const filePath = path.join(UPLOADS_DIR, cleanFileName);

      await fs.writeFile(filePath, buffer);
      imageSrc = `/images/uploads/${cleanFileName}`;
      writeToFsSuccess = true;
    } catch (fsError) {
      console.warn('Fs write failed, falling back to Base64 image storage:', fsError);
      // Fallback: Convert to Base64
      const mimeType = file.type || 'image/png';
      imageSrc = `data:${mimeType};base64,${buffer.toString('base64')}`;
    }

    const timestamp = Date.now();
    const newEvent: CalendarEvent = {
      id: timestamp.toString(),
      src: imageSrc,
      title,
      date: date || new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
    };

    // Save events
    // 1. Try Vercel KV
    const kvEvents = await getEventsFromKV();
    if (kvEvents !== null) {
      const updatedEvents = [newEvent, ...kvEvents];
      await writeEventsToKV(updatedEvents);
      return NextResponse.json(updatedEvents);
    }

    // 2. Try Local Filesystem
    if (writeToFsSuccess) {
      try {
        await ensureDirectoryExists(path.dirname(DATA_FILE));
        let existingData: CalendarEvent[] = [];
        try {
          const dataStr = await fs.readFile(DATA_FILE, 'utf8');
          existingData = JSON.parse(dataStr);
        } catch {
          // empty
        }
        existingData.unshift(newEvent);
        await fs.writeFile(DATA_FILE, JSON.stringify(existingData, null, 2));
        return NextResponse.json(existingData);
      } catch (fsError) {
        console.warn('Filesystem database write failed, falling back to in-memory:', fsError);
      }
    }

    // 3. InMemory Fallback
    inMemoryEvents.unshift(newEvent);
    return NextResponse.json(inMemoryEvents);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown database error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    if (!(await verifyAdmin())) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'Missing event ID' }, { status: 400 });
    }

    // 1. Try Vercel KV
    const kvEvents = await getEventsFromKV();
    if (kvEvents !== null) {
      const updatedEvents = kvEvents.filter((e) => e.id !== id);
      await writeEventsToKV(updatedEvents);
      return NextResponse.json(updatedEvents);
    }

    // 2. Try Local Filesystem
    try {
      let events: CalendarEvent[] = [];
      try {
        const dataStr = await fs.readFile(DATA_FILE, 'utf8');
        events = JSON.parse(dataStr);
      } catch {
        return NextResponse.json({ error: 'Events file not found' }, { status: 404 });
      }

      const eventToDelete = events.find((e) => e.id === id);
      if (!eventToDelete) {
        return NextResponse.json({ error: 'Event not found' }, { status: 404 });
      }

      // Try deleting local file
      if (eventToDelete.src.startsWith('/images/uploads/')) {
        const filename = path.basename(eventToDelete.src);
        const filePath = path.join(UPLOADS_DIR, filename);
        try {
          await fs.unlink(filePath);
        } catch (e) {
          console.warn('Could not delete image file:', filePath, e);
        }
      }

      const updatedEvents = events.filter((e) => e.id !== id);
      await fs.writeFile(DATA_FILE, JSON.stringify(updatedEvents, null, 2));
      return NextResponse.json(updatedEvents);
    } catch (fsError) {
      console.warn('Local filesystem delete failed, using in-memory database:', fsError);
      inMemoryEvents = inMemoryEvents.filter((e) => e.id !== id);
      return NextResponse.json(inMemoryEvents);
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown database error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
