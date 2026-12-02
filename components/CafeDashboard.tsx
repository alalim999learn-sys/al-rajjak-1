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
    period === 'daily' ? 'Today' : period === 'weekly' ? 'This Week' : 'This Month';

  return (
    <div className="min-h-screen w-full bg-stone-50 text-stone-900 p-4 sm:p-8 antialiased">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Top Header */}
        <div className="bg-white border border-stone-200 rounded-3xl p-5 sm:p-6 shadow-2xs flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-[#3e2723] text-amber-300 flex items-center justify-center text-2xl shadow-2xs flex-shrink-0">
              ☕
            </div>
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-amber-800">
                Astral Café • 8 Regency St
              </p>
              <h1 className="text-2xl sm:text-3xl font-black text-stone-950 tracking-tight">
                Sales & Orders Overview
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href="/c"
              className="bg-stone-100 hover:bg-stone-200 border border-stone-300 text-stone-800 font-bold text-xs sm:text-sm px-4 py-2.5 rounded-xl transition-colors"
            >
              ← View Menu
            </Link>
            <button
              type="button"
              onClick={() => loadOrders(period)}
              className="bg-[#3e2723] hover:bg-[#2c1c19] text-amber-300 font-black text-xs sm:text-sm px-4 py-2.5 rounded-xl shadow-2xs cursor-pointer transition-colors"
            >
              ↻ Refresh
            </button>
          </div>
        </div>

        {/* Period Filter Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex bg-white border border-stone-200 p-1.5 rounded-2xl shadow-2xs gap-1">
            {(
              [
                { id: 'daily', label: 'Today' },
                { id: 'weekly', label: 'This Week' },
                { id: 'monthly', label: 'This Month' },
              ] as { id: Period; label: string }[]
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setPeriod(tab.id)}
                className={`px-4 sm:px-5 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition-all cursor-pointer ${
                  period === tab.id
                    ? 'bg-[#3e2723] text-amber-300 shadow-2xs'
                    : 'text-stone-600 hover:text-stone-950 hover:bg-stone-100'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <span className="inline-flex items-center gap-1.5 bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-extrabold px-3.5 py-1.5 rounded-full">
            <span>●</span>
            <span>Updated Live</span>
          </span>
        </div>

        {errorMsg && (
          <div className="bg-rose-50 border border-rose-200 text-rose-800 p-4 rounded-2xl text-sm font-bold">
            ⚠️ {errorMsg}
          </div>
        )}

        {/* Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
          <div className="bg-white border border-stone-200 rounded-3xl p-6 shadow-2xs">
            <p className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-stone-500">
              {periodTitle}&apos;s Total Sales
            </p>
            <p className="text-4xl sm:text-5xl font-black text-stone-950 mt-2 tracking-tight">
              £{Number(data.totalAmount || 0).toFixed(2)}
            </p>
            <p className="text-xs font-bold text-emerald-700 mt-3">
              ✓ All card payments recorded
            </p>
          </div>

          <div className="bg-white border border-stone-200 rounded-3xl p-6 shadow-2xs">
            <p className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-stone-500">
              {periodTitle}&apos;s Paid Orders
            </p>
            <p className="text-4xl sm:text-5xl font-black text-stone-950 mt-2 tracking-tight">
              {loading ? '...' : data.count}
            </p>
            <p className="text-xs font-semibold text-stone-500 mt-3">
              {data.count === 1 ? '1 completed customer order' : `${data.count} completed customer orders`}
            </p>
          </div>
        </div>

        {/* Orders List */}
        <div className="bg-white border border-stone-200 rounded-3xl p-5 sm:p-6 shadow-2xs space-y-4">
          <div className="flex items-center justify-between border-b border-stone-100 pb-3.5">
            <h2 className="text-base sm:text-lg font-black text-stone-950">
              Recent Orders ({periodTitle})
            </h2>
            <span className="text-xs sm:text-sm font-extrabold text-stone-500">
              {data.orders.length} {data.orders.length === 1 ? 'order' : 'orders'}
            </span>
          </div>

          {loading ? (
            <p className="text-sm font-semibold text-stone-500 py-10 text-center">
              Loading orders...
            </p>
          ) : data.orders.length === 0 ? (
            <p className="text-sm font-semibold text-stone-500 py-10 text-center">
              No paid orders for {periodTitle.toLowerCase()} yet.
            </p>
          ) : (
            <div className="divide-y divide-stone-100">
              {data.orders.map((order) => (
                <div
                  key={order.orderId}
                  className="py-4 flex flex-wrap items-center justify-between gap-3 hover:bg-stone-50/70 px-2 rounded-2xl transition-colors"
                >
                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="bg-stone-100 border border-stone-200 text-stone-900 text-xs font-black px-2.5 py-0.5 rounded-lg">
                        Order #{order.orderId}
                      </span>
                      <p className="text-sm sm:text-base font-extrabold text-stone-950">
                        {order.itemsSummary}
                      </p>
                    </div>
                    <p className="text-xs font-semibold text-stone-500">
                      {new Date(order.createdAt).toLocaleString('en-GB')}
                      {order.cardLast4 ? ` • Card •••• ${order.cardLast4}` : ''}
                    </p>
                  </div>

                  <div className="text-right">
                    <span className="text-base sm:text-lg font-black text-emerald-700 bg-emerald-50 border border-emerald-200 px-3.5 py-1.5 rounded-xl inline-block">
                      £{Number(order.totalAmount).toFixed(2)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}