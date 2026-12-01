//C:\Users\Shanon\al-rajjak-1\components\OwnerDashboard.tsx



'use client';

import React, { useState, useEffect, useCallback } from 'react';

export interface DashboardOrder {
  orderId: string;
  shopId: string;
  itemsSummary: string;
  totalAmount: number;
  cardLast4?: string;
  status?: string;
  createdAt: string;
}

interface OwnerDashboardProps {
  shopId: string;
  refreshKey: number;
  onBackToMenu: () => void;
}

type PeriodType = 'daily' | 'weekly' | 'monthly';

export default function OwnerDashboard({
  shopId,
  refreshKey,
  onBackToMenu,
}: OwnerDashboardProps) {
  const [period, setPeriod] = useState<PeriodType>('daily');
  const [orders, setOrders] = useState<DashboardOrder[]>([]);
  const [totalAmount, setTotalAmount] = useState<number>(0);
  const [count, setCount] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const loadSales = useCallback(
    async (selectedPeriod: PeriodType) => {
      setLoading(true);
      setErrorMsg(null);
      try {
        const res = await fetch(
          `/api/orders?shopId=${encodeURIComponent(shopId)}&period=${selectedPeriod}`,
          { cache: 'no-store' }
        );
        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.error || 'Could not load sales data');
        }

        setOrders(Array.isArray(data.orders) ? data.orders : []);
        setTotalAmount(Number(data.totalAmount || 0));
        setCount(Number(data.count || 0));
      } catch (err: unknown) {
        setErrorMsg(err instanceof Error ? err.message : 'Failed to fetch dashboard data');
      } finally {
        setLoading(false);
      }
    },
    [shopId]
  );

  useEffect(() => {
    loadSales(period);
  }, [period, refreshKey, loadSales]);

  const formatTime = (iso: string) => {
    try {
      return new Date(iso).toLocaleString('en-GB', {
        day: '2-digit',
        month: 'short',
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch {
      return iso;
    }
  };

  return (
    <main className="w-full flex-1 overflow-y-auto bg-neutral-50 px-4 pt-[85px] pb-32 space-y-4 z-10">
      {/* Top Controls */}
      <div className="flex gap-2">
        <button
          type="button"
          onClick={onBackToMenu}
          className="flex-1 bg-neutral-950 hover:bg-neutral-900 text-amber-400 py-3 rounded-2xl text-xs font-black flex items-center justify-center gap-2 shadow-md cursor-pointer transition-all active:scale-95"
        >
          <span>← Return to Menu & Pay Services</span>
        </button>

        <button
          type="button"
          onClick={() => loadSales(period)}
          className="bg-white hover:bg-neutral-100 border border-neutral-300 text-neutral-800 px-3.5 py-3 rounded-2xl text-xs font-black cursor-pointer transition-all active:scale-95"
          title="Refresh Firestore Data"
        >
          ↻ Sync
        </button>
      </div>

      {/* Daily / Weekly / Monthly Switcher */}
      <div className="grid grid-cols-3 gap-2 bg-neutral-200/80 p-1 rounded-2xl">
        {(
          [
            { id: 'daily', label: 'Daily' },
            { id: 'weekly', label: 'Weekly' },
            { id: 'monthly', label: 'Monthly' },
          ] as const
        ).map((item) => {
          const isSelected = period === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setPeriod(item.id)}
              className={`py-2 rounded-xl text-xs font-black transition-all cursor-pointer ${
                isSelected
                  ? 'bg-neutral-950 text-amber-400 shadow-sm'
                  : 'text-neutral-700 hover:text-neutral-950'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {/* Sales Summary Cards */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-white border border-neutral-200 p-4 rounded-3xl shadow-sm flex flex-col justify-between">
          <span className="text-[10px] uppercase font-extrabold tracking-wider text-amber-600">
            {period} Revenue
          </span>
          <h3 className="text-2xl font-black text-neutral-900 mt-2">
            £{totalAmount.toFixed(2)}
          </h3>
          <p className="text-[10px] text-neutral-500 mt-1">Firestore Live Total</p>
        </div>

        <div className="bg-white border border-neutral-200 p-4 rounded-3xl shadow-sm flex flex-col justify-between">
          <span className="text-[10px] uppercase font-extrabold tracking-wider text-emerald-600">
            {period} Paid Services
          </span>
          <h3 className="text-2xl font-black text-neutral-900 mt-2">{count}</h3>
          <p className="text-[10px] text-neutral-500 mt-1">Verified Checkouts</p>
        </div>
      </div>

      {/* History Board */}
      <div className="space-y-3 pt-1">
        <div className="flex justify-between items-center px-1">
          <h3 className="text-xs font-black uppercase tracking-wider text-neutral-600">
            Order History Board ({period})
          </h3>
          <span className="text-[10px] bg-emerald-100 text-emerald-700 border border-emerald-300 px-2 py-0.5 rounded-full font-extrabold">
            ● Firestore Synced
          </span>
        </div>

        {loading ? (
          <div className="bg-white border border-neutral-200 p-6 rounded-3xl text-center text-xs font-bold text-neutral-500">
            Loading {period} orders...
          </div>
        ) : errorMsg ? (
          <div className="bg-rose-50 border border-rose-200 p-4 rounded-2xl text-xs font-bold text-rose-700">
            ⚠️ {errorMsg}
          </div>
        ) : orders.length === 0 ? (
          <div className="bg-white border border-neutral-200 p-8 rounded-3xl text-center space-y-2 shadow-xs">
            <span className="text-2xl">✂️</span>
            <p className="text-xs font-bold text-neutral-800">No paid services in {period} view yet</p>
            <p className="text-[11px] text-neutral-500">
              Complete a payment from the menu to save and see live updates here.
            </p>
          </div>
        ) : (
          <div className="space-y-2.5">
            {orders.map((order) => (
              <div
                key={order.orderId}
                className="bg-white border border-neutral-200 p-4 rounded-2xl shadow-xs space-y-2"
              >
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-black text-neutral-900">
                      Service #{order.orderId}
                    </span>
                    <span className="text-[9px] bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded-full font-extrabold">
                      PAID{order.cardLast4 ? ` •••• ${order.cardLast4}` : ''}
                    </span>
                  </div>
                  <span className="text-sm font-black text-amber-600">
                    £{Number(order.totalAmount || 0).toFixed(2)}
                  </span>
                </div>

                <p className="text-xs font-bold text-neutral-800 bg-neutral-50 rounded-xl p-2.5 border border-neutral-100">
                  {order.itemsSummary}
                </p>

                <div className="flex justify-between items-center text-[10px] text-neutral-400">
                  <span>{formatTime(order.createdAt)}</span>
                  <span className="text-emerald-600 font-bold">✓ Saved in Firestore</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}