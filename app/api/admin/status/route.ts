import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import crypto from 'crypto';

export async function GET() {
  try {
    const cookieStore = await cookies();
    const sessionCookie = cookieStore.get('kalika_admin_session')?.value;

    if (!sessionCookie) {
      return NextResponse.json({ isAdmin: false });
    }

    const expectedPasscode = process.env.ADMIN_PASSCODE || 'kalika123';
    const expectedHash = crypto.createHash('sha256').update(expectedPasscode).digest('hex');

    if (sessionCookie === expectedHash) {
      return NextResponse.json({ isAdmin: true });
    }

    return NextResponse.json({ isAdmin: false });
  } catch {
    return NextResponse.json({ isAdmin: false }, { status: 500 });
  }
}
