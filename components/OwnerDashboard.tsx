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

  const periodLabel =
    period === 'daily' ? 'Today' : period === 'weekly' ? 'This Week' : 'This Month';

  return (
    <main className="w-full flex-1 overflow-y-auto bg-neutral-50 px-4 sm:px-6 pt-5 pb-20 z-10">
      <div className="max-w-5xl mx-auto space-y-5">
        {/* Top Controls */}
        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={onBackToMenu}
            className="flex-1 bg-white hover:bg-neutral-100 border border-neutral-300 text-neutral-900 py-3 px-4 rounded-2xl text-xs sm:text-sm font-extrabold flex items-center justify-center gap-2 shadow-2xs cursor-pointer transition-all active:scale-[0.99]"
          >
            <span>← Return to Menu & Pay Services</span>
          </button>

          <button
            type="button"
            onClick={() => loadSales(period)}
            className="bg-neutral-950 hover:bg-neutral-800 text-amber-400 px-4 py-3 rounded-2xl text-xs sm:text-sm font-black cursor-pointer transition-all active:scale-[0.99] shadow-2xs"
            title="Refresh Firestore Data"
          >
            ↻ Sync
          </button>
        </div>

        {/* Daily / Weekly / Monthly Switcher */}
        <div className="inline-flex bg-white border border-neutral-200 p-1.5 rounded-2xl shadow-2xs gap-1">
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
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-black transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-neutral-950 text-amber-400 shadow-2xs'
                    : 'text-neutral-600 hover:text-neutral-950 hover:bg-neutral-100'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Sales Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-white border border-neutral-200 p-5 sm:p-6 rounded-3xl shadow-2xs flex flex-col justify-between">
            <span className="text-xs uppercase font-extrabold tracking-wider text-amber-700">
              {periodLabel} Revenue
            </span>
            <h3 className="text-3xl sm:text-4xl font-black text-neutral-950 mt-2">
              £{totalAmount.toFixed(2)}
            </h3>
            <p className="text-xs text-neutral-500 mt-2">Live Sales Total</p>
          </div>

          <div className="bg-white border border-neutral-200 p-5 sm:p-6 rounded-3xl shadow-2xs flex flex-col justify-between">
            <span className="text-xs uppercase font-extrabold tracking-wider text-emerald-700">
              {periodLabel} Paid Services
            </span>
            <h3 className="text-3xl sm:text-4xl font-black text-neutral-950 mt-2">{count}</h3>
            <p className="text-xs text-neutral-500 mt-2">Completed Checkouts</p>
          </div>
        </div>

        {/* History Board */}
        <div className="bg-white border border-neutral-200 rounded-3xl p-5 sm:p-6 shadow-2xs space-y-4">
          <div className="flex justify-between items-center border-b border-neutral-100 pb-3">
            <h3 className="text-sm sm:text-base font-black uppercase tracking-wider text-neutral-800">
              Order History Board ({periodLabel})
            </h3>
            <span className="text-xs bg-emerald-50 text-emerald-700 border border-emerald-200 px-3 py-1 rounded-full font-extrabold">
              ● Live Synced
            </span>
          </div>

          {loading ? (
            <div className="bg-neutral-50 border border-neutral-200 p-6 rounded-2xl text-center text-xs sm:text-sm font-bold text-neutral-500">
              Loading {periodLabel.toLowerCase()} orders...
            </div>
          ) : errorMsg ? (
            <div className="bg-rose-50 border border-rose-200 p-4 rounded-2xl text-xs sm:text-sm font-bold text-rose-700">
              ⚠️ {errorMsg}
            </div>
          ) : orders.length === 0 ? (
            <div className="bg-neutral-50 border border-neutral-200 p-8 rounded-2xl text-center space-y-2">
              <span className="text-2xl">✂️</span>
              <p className="text-xs sm:text-sm font-bold text-neutral-800">
                No paid services in {periodLabel.toLowerCase()} view yet
              </p>
              <p className="text-xs text-neutral-500">
                Complete a payment from the menu to save and see live updates here.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-neutral-100">
              {orders.map((order) => (
                <div
                  key={order.orderId}
                  className="py-4 flex flex-wrap items-center justify-between gap-3 hover:bg-neutral-50/80 px-2 rounded-2xl transition-colors"
                >
                  <div className="space-y-1.5 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs sm:text-sm font-black text-neutral-950">
                        Service #{order.orderId}
                      </span>
                      <span className="text-[10px] bg-emerald-50 text-emerald-700 border border-emerald-200 px-2.5 py-0.5 rounded-full font-extrabold">
                        PAID{order.cardLast4 ? ` •••• ${order.cardLast4}` : ''}
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm font-bold text-neutral-800">
                      {order.itemsSummary}
                    </p>

                    <p className="text-xs text-neutral-500">
                      {formatTime(order.createdAt)} • Saved
                    </p>
                  </div>

                  <span className="text-base sm:text-lg font-black text-emerald-700 bg-emerald-50 border border-emerald-200 px-3.5 py-1.5 rounded-xl">
                    £{Number(order.totalAmount || 0).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}