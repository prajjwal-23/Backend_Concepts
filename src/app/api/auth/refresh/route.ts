import { NextRequest, NextResponse } from 'next/server';
import { signToken, verifyToken } from '@/lib/auth';
import { REFRESH_TOKEN_EXPIRES_IN } from '@/lib/constants';

export async function POST(req: NextRequest) {
  const refreshToken = req.cookies.get('refreshToken')?.value;

  if (!refreshToken) {
    return NextResponse.json({ error: 'Missing refresh token' }, { status: 401 });
  }

  try {
    const user = verifyToken(refreshToken); // will throw if invalid
    if (!user) {
        return NextResponse.json({ error: 'Invalid refresh token' }, { status: 403 });
    }

    const newToken = signToken(user);

    const res = NextResponse.json({ message: 'Token refreshed' });
    res.cookies.set('token', newToken, {
      httpOnly: true,
      path: '/',
      maxAge: 15 * 60, // 15 minutes
    });

    return res;
  } catch {
    return NextResponse.json({ error: 'Invalid refresh token' }, { status: 403 });
  }
}
