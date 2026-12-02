////C:\Users\Shanon\al-rajjak-1\app\b\dashboard\page.tsx



'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import OwnerDashboard from '@/components/OwnerDashboard';

const SHOP_ID = 'barber-king-w1u';

export default function BarberOwnerDashboardPage() {
  const [refreshKey, setRefreshKey] = useState<number>(0);

  return (
    <div className="min-h-screen w-full bg-neutral-50 text-neutral-900 flex flex-col antialiased">
      {/* Top Bar */}
      <header className="bg-white text-neutral-900 px-4 sm:px-6 py-3.5 border-b border-neutral-200 z-30 sticky top-0 left-0 right-0 shadow-2xs">
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-3 w-full">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-2xl bg-neutral-950 text-amber-400 flex items-center justify-center text-base font-black flex-shrink-0">
              📊
            </div>
            <div className="min-w-0">
              <h1 className="text-sm sm:text-base font-black tracking-wide text-neutral-950 leading-none truncate">
                Owner Dashboard
              </h1>
              <p className="text-[11px] text-neutral-500 font-medium mt-1 truncate">
                Barber King • 74 Baker St, W1U 6TB
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            <button
              type="button"
              onClick={() => setRefreshKey((k) => k + 1)}
              className="bg-neutral-100 hover:bg-neutral-200 border border-neutral-300 text-neutral-800 px-3 py-1.5 rounded-full text-xs font-bold cursor-pointer transition-colors"
            >
              ↻ Sync
            </button>

            <Link
              href="/b"
              className="bg-neutral-950 hover:bg-neutral-800 text-amber-400 px-3.5 py-1.5 rounded-full text-xs font-black transition-colors"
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