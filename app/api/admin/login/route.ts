import { NextResponse } from 'next/server';
import crypto from 'crypto';

export async function POST(request: Request) {
  try {
    const { passcode } = await request.json();
    const expectedPasscode = process.env.ADMIN_PASSCODE || 'kalika123';

    if (passcode === expectedPasscode) {
      const response = NextResponse.json({ success: true });
      const hashedSessionVal = crypto.createHash('sha256').update(expectedPasscode).digest('hex');

      // Set secure HTTP-only cookie
      response.cookies.set('kalika_admin_session', hashedSessionVal, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        path: '/',
        maxAge: 60 * 60 * 24, // 24 hours
      });

      return response;
    }

    return NextResponse.json({ error: 'Invalid admin passcode.' }, { status: 401 });
  } catch {
    return NextResponse.json({ error: 'Server login error.' }, { status: 500 });
  }
}
