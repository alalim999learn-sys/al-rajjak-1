////C:\Users\Shanon\al-rajjak-1\app\b\dashboard\page.tsx



'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import OwnerDashboard from '@/components/OwnerDashboard';

const SHOP_ID = 'barber-king-w1u';

export default function BarberOwnerDashboardPage() {
  const [refreshKey, setRefreshKey] = useState<number>(0);

  return (
    <div className="min-h-screen w-full bg-neutral-950 flex flex-col antialiased">
      {/* Top Bar */}
      <header className="bg-neutral-950 text-white px-4 py-3.5 border-b border-neutral-800/80 z-30 fixed top-0 left-0 right-0 shadow-md">
        <div className="flex items-center justify-between w-full">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl border border-amber-500/30 flex items-center justify-center text-amber-400 text-base">
              📊
            </div>
            <div>
              <h1 className="text-sm font-black tracking-wider uppercase text-amber-400 leading-none">
                Owner Dashboard
              </h1>
              <p className="text-[10px] text-neutral-400 font-medium mt-1">
                Barber King • 74 Baker St, W1U 6TB
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setRefreshKey((k) => k + 1)}
              className="bg-neutral-800 hover:bg-neutral-700 text-neutral-200 px-3 py-1.5 rounded-full text-xs font-bold cursor-pointer"
            >
              ↻ Sync
            </button>

            <Link
              href="/b"
              className="bg-amber-400 hover:bg-amber-300 text-neutral-950 px-3.5 py-1.5 rounded-full text-xs font-black"
            >
              Menu (/b)
            </Link>
          </div>
        </div>
      </header>

      {/* Dashboard Body */}
      <OwnerDashboard
        shopId={SHOP_ID}
        refreshKey={refreshKey}
        onBackToMenu={() => {
          window.location.href = '/b';
        }}
      />
    </div>
  );
}