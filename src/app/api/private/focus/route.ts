import { NextRequest, NextResponse } from 'next/server';
import { isCloudFocus } from '@/lib/cloudFocus';
import { setCloudFocus } from '@/lib/cloudFocusStore';

export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
  const password = request.headers.get('x-private-password');

  if (password !== process.env.PRIVATE_ROUTE_PASSWORD) {
    return NextResponse.json({ authorized: false }, { status: 401 });
  }

  let body: { focus?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Expected a JSON body.' }, { status: 400 });
  }

  if (!isCloudFocus(body.focus)) {
    return NextResponse.json({ error: 'Focus must be gcp or aws.' }, { status: 400 });
  }

  const saved = await setCloudFocus(body.focus);
  return NextResponse.json({ authorized: true, ...saved });
}
