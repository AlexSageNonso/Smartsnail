import { NextResponse } from 'next/server';
import { prisma } from '../../../../lib/prisma.js';
import { sendRedemptionEmail } from '../../../../src/utils/emailUtils.js';

export async function POST(request) {
  try {
    const { userId, uniqueCode, referralId, email } = await request.json();

    // Validate required input fields
    if (!userId || !uniqueCode || !email || !referralId) {
      return NextResponse.json(
        { error: 'Missing required fields: userId, uniqueCode, email, or referral link.' },
        { status: 400 }
      );
    }

    // Check if the unique code exists and whether it has already been redeemed
    const code = await prisma.generatedCode.findUnique({
      where: { code: uniqueCode },
    });
    if (!code) {
      return NextResponse.json(
        { error: 'Invalid code. Please check your input.' },
        { status: 400 }
      );
    }
    if (code.isRedeemed) {
      return NextResponse.json(
        { error: 'Code already redeemed. Please try another one.' },
        { status: 400 }
      );
    }

    // Validate referral ID
    const referrer = await prisma.user.findUnique({ where: { id: referralId } });
    if (!referrer) {
      return NextResponse.json(
        { error: 'Invalid referral ID or referrer does not exist.' },
        { status: 400 }
      );
    }

    // Mark the code as redeemed
    await prisma.generatedCode.update({
      where: { code: uniqueCode },
      data: {
        isRedeemed: true,
        redeemedAt: new Date(),
        redeemedBy: userId,
      },
    });

    // Reward the user with 100,000 coins
    await prisma.user.update({
      where: { id: userId },
      data: { points: { increment: 100000 } },
    });

    // Reward the referrer (30,000 coins)
    await prisma.user.update({
      where: { id: referralId },
      data: { points: { increment: 30000 } },
    });

    // Send confirmation email for successful redemption
    await sendRedemptionEmail(email);

    // Return a success response
    return NextResponse.json({
      success: true,
      message: 'Code redeemed successfully! You have earned 100,000 Shells.',
    });
  } catch (error) {
    console.error('Error processing request:', error);
    return NextResponse.json(
      { error: 'Internal Server Error. Please try again later.' },
      { status: 500 }
    );
  }
}
