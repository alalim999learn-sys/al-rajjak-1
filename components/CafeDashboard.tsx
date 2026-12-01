////C:\Users\Shanon\al-rajjak-1\components\CafeDashboard.tsx







'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';

const SHOP_ID = 'cafe-artisan-w1u';

type Period = 'daily' | 'weekly' | 'monthly';

interface OrderRecord {
  orderId: string;
  shopId: string;
  itemsSummary: string;
  totalAmount: number;
  cardLast4?: string;
  status: string;
  createdAt: string;
}

interface OrdersResponse {
  period: Period;
  count: number;
  totalAmount: number;
  orders: OrderRecord[];
  error?: string;
}

export default function CafeDashboard() {
  const [period, setPeriod] = useState<Period>('daily');
  const [data, setData] = useState<OrdersResponse>({
    period: 'daily',
    count: 0,
    totalAmount: 0,
    orders: [],
  });
  const [loading, setLoading] = useState<boolean>(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const loadOrders = useCallback(async (selectedPeriod: Period) => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const res = await fetch(
        `/api/cafe-orders?shopId=${encodeURIComponent(SHOP_ID)}&period=${selectedPeriod}`,
        { cache: 'no-store' }
      );
      const json: OrdersResponse = await res.json();
      if (!res.ok) {
        setErrorMsg(json.error || 'Failed to load café orders');
      } else {
        setData(json);
      }
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Network error');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadOrders(period);
  }, [period, loadOrders]);

  const periodTitle =
    period === 'daily' ? 'Daily' : period === 'weekly' ? 'Weekly' : 'Monthly';

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 p-4 sm:p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-800 pb-4">
          <div>
            <p className="text-[11px] font-black uppercase tracking-widest text-amber-400">
              Astral Café • Separate Firebase Project
            </p>
            <h1 className="text-2xl font-black text-white mt-0.5">
              Café Owner Dashboard
            </h1>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/c"
              className="bg-stone-800 hover:bg-stone-700 text-stone-200 font-bold text-xs px-3.5 py-2 rounded-xl"
            >
              ← Back to /c Menu
            </Link>
            <button
              type="button"
              onClick={() => loadOrders(period)}
              className="bg-amber-400 hover:bg-amber-300 text-stone-950 font-black text-xs px-4 py-2 rounded-xl uppercase tracking-wider cursor-pointer"
            >
              ↻ Sync
            </button>
          </div>
        </div>

        <div className="inline-flex bg-stone-900 border border-stone-800 p-1 rounded-2xl gap-1">
          {(['daily', 'weekly', 'monthly'] as Period[]).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setPeriod(tab)}
              className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
                period === tab
                  ? 'bg-amber-400 text-stone-950'
                  : 'text-stone-400 hover:text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {errorMsg && (
          <div className="bg-rose-950/70 border border-rose-500/50 text-rose-200 p-4 rounded-2xl text-xs font-bold">
            ⚠️ {errorMsg}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-stone-900 border border-stone-800 rounded-2xl p-5">
            <p className="text-xs uppercase font-bold text-stone-400">
              {periodTitle} Café Revenue
            </p>
            <p className="text-4xl font-black text-amber-400 mt-2">
              £{Number(data.totalAmount || 0).toFixed(2)}
            </p>
            <p className="text-[11px] text-emerald-400 font-semibold mt-2">
              ● Café Firestore Synced
            </p>
          </div>

          <div className="bg-stone-900 border border-stone-800 rounded-2xl p-5">
            <p className="text-xs uppercase font-bold text-stone-400">
              {periodTitle} Paid Orders
            </p>
            <p className="text-4xl font-black text-white mt-2">
              {loading ? '...' : data.count}
            </p>
            <p className="text-[11px] text-stone-400 font-semibold mt-2">
              Shop ID: {SHOP_ID}
            </p>
          </div>
        </div>

        <div className="bg-stone-900 border border-stone-800 rounded-2xl p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-black uppercase tracking-wider text-white">
              Order History ({periodTitle})
            </h2>
            <span className="text-xs text-emerald-400 font-bold">
              ● Live Firestore
            </span>
          </div>

          {loading ? (
            <p className="text-xs text-stone-400 py-6 text-center">Loading café orders...</p>
          ) : data.orders.length === 0 ? (
            <p className="text-xs text-stone-400 py-6 text-center">
              No café orders found for {period}.
            </p>
          ) : (
            <div className="divide-y divide-stone-800">
              {data.orders.map((order) => (
                <div
                  key={order.orderId}
                  className="py-3 flex flex-wrap items-center justify-between gap-2"
                >
                  <div>
                    <p className="text-xs font-black text-white">
                      #{order.orderId} • {order.itemsSummary}
                    </p>
                    <p className="text-[11px] text-stone-400">
                      {new Date(order.createdAt).toLocaleString('en-GB')}
                      {order.cardLast4 ? ` • Card •••• ${order.cardLast4}` : ''}
                    </p>
                  </div>
                  <span className="text-sm font-black text-emerald-400">
                    £{Number(order.totalAmount).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}