import { getReferrals, getReferrer, saveReferral } from '@/lib/storage';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  const { userId, referralId } = await request.json();
  
  if (!userId || !referralId) {
    return NextResponse.json({ error: 'Missing userId or referralId' }, { status: 400 });
  }

  saveReferral(userId, referralId);
  return NextResponse.json({ success: true });
}

export async function GET(request: NextRequest) {
  const userId = request.nextUrl.searchParams.get('userId');
  
  if (!userId) {
    return NextResponse.json({ error: 'Missing userId' }, { status: 400 });
  }

  const referrals = getReferrals(userId);
  const referrer = getReferrer(userId);

  return NextResponse.json({ referrals, referrer });
}