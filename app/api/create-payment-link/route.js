/////////C:\Users\Shanon\al-rajjak-1\app\api\create-payment-link\route.js







import { NextResponse } from 'next/server';
import crypto from 'crypto';

export async function POST(request) {
  try {
    const { sourceId, amount, orderId } = await request.json();

    if (!sourceId || !amount) {
      return NextResponse.json({ success: false, error: 'Missing payment details' }, { status: 400 });
    }

    const accessToken = process.env.SQUARE_ACCESS_TOKEN;
    const locationId = process.env.SQUARE_LOCATION_ID;

    if (!accessToken || !locationId) {
      return NextResponse.json(
        { success: false, error: 'Missing SQUARE_ACCESS_TOKEN or SQUARE_LOCATION_ID in .env.local' },
        { status: 500 }
      );
    }

    // Square Payments API-এ সরাসরি কার্ড টোকেন চার্জ করার রিকোয়েস্ট
    const response = await fetch('https://connect.squareupsandbox.com/v2/payments', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
        'Square-Version': '2025-01-23',
      },
      body: JSON.stringify({
        source_id: sourceId, // ফ্রন্টএন্ড থেকে আসা কার্ড টোকেন
        idempotency_key: crypto.randomUUID(),
        amount_money: {
          amount: Number(amount), // পেনি বা সেন্টে হিসাব (যেমন: £4.00 = 400)
          currency: 'GBP',
        },
        location_id: locationId,
        note: `Astral Café Table Order #${orderId || '1'}`,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error('Square Payment Error Response:', data);
      const errorMsg = data.errors ? data.errors.map((e) => e.detail).join(', ') : 'Payment failed';
      return NextResponse.json({ success: false, error: errorMsg }, { status: 400 });
    }

    return NextResponse.json({
      success: true,
      payment: data.payment,
    });

  } catch (error) {
    console.error('Server Error:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Internal Server Error' },
      { status: 500 }
    );
  }
}