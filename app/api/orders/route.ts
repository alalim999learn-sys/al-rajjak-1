////C:\Users\Shanon\al-rajjak-1\app\api\orders\route.ts



import { NextResponse } from 'next/server';
import { getAdminDb } from '@/app/lib/firebaseAdmin';


export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { orderId, shopId, itemsSummary, totalAmount, cardLast4 } = body;

    if (!orderId || !shopId || !itemsSummary || typeof totalAmount !== 'number') {
      return NextResponse.json({ error: 'Invalid order payload' }, { status: 400 });
    }

    const createdAt = new Date().toISOString();
    const record = {
      orderId: String(orderId),
      shopId: String(shopId),
      itemsSummary: String(itemsSummary),
      totalAmount: Number(totalAmount.toFixed(2)),
      cardLast4: cardLast4 ? String(cardLast4) : '',
      status: 'PAID',
      createdAt,
    };

    const db = getAdminDb();
    await db.collection('orders').doc(record.orderId).set(record);

    return NextResponse.json({ ok: true, order: record }, { status: 201 });
  } catch (err) {
    console.error('POST /api/orders error:', err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to save order' },
      { status: 500 }
    );
  }
}

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const shopId = searchParams.get('shopId') || 'barber-king-w1u';
    const period = searchParams.get('period') || 'daily';

    const now = new Date();
    let startIso: string;

    if (period === 'weekly') {
      startIso = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000).toISOString();
    } else if (period === 'monthly') {
      startIso = new Date(now.getFullYear(), now.getMonth(), 1).toISOString();
    } else {
      startIso = new Date(now.getFullYear(), now.getMonth(), now.getDate()).toISOString();
    }

    const db = getAdminDb();
    const snapshot = await db
      .collection('orders')
      .where('shopId', '==', shopId)
      .get();

    const orders = snapshot.docs
      .map((doc) => doc.data())
      .filter((item) => typeof item.createdAt === 'string' && item.createdAt >= startIso)
      .sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));

    const totalAmount = orders.reduce((sum, item) => sum + Number(item.totalAmount || 0), 0);

    return NextResponse.json({
      period,
      count: orders.length,
      totalAmount: Number(totalAmount.toFixed(2)),
      orders,
    });
  } catch (err) {
    console.error('GET /api/orders error:', err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to fetch orders' },
      { status: 500 }
    );
  }
}