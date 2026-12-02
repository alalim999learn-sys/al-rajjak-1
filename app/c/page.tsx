/////////C:\Users\Shanon\al-rajjak-1\app\c\page.tsx







'use client';

import React, { useState } from 'react';
import SquareCheckoutModal from '@/components/SquareCheckoutModal';

const SHOP_ID = 'cafe-artisan-w1u';

interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  priceValue: number;
  image: string;
  badge?: string;
}

interface Category {
  id: string;
  title: string;
  subtitle: string;
  items: MenuItem[];
}

const CAFE_MENU_DATA: Category[] = [
  {
    id: 'hot-drinks',
    title: 'Hot Drinks',
    subtitle: '',
    items: [
      {
        id: 'flat-white',
        name: 'Flat White',
        description: 'Rich espresso with micro-foamed velvety milk.',
        price: '£3.50',
        priceValue: 3.50,
        image: '/30/white.jpg',
        badge: 'Popular'
      },
      {
        id: 'latte',
        name: 'Latte / Cappuccino',
        description: 'Classic espresso balanced with steamed milk and foam.',
        price: '£3.80',
        priceValue: 3.80,
        image: '/30/latte.jpg'
      },
      {
        id: 'americano',
        name: 'Americano',
        description: 'Espresso shots topped with hot water for a clean, bold taste.',
        price: '£3.00',
        priceValue: 3.00,
        image: '/30/ameriano.jpg'
      },
      {
        id: 'espresso',
        name: 'Espresso',
        description: 'Short, strong, and intensely aromatic single or double shot.',
        price: '£2.50',
        priceValue: 2.50,
        image: '/30/epress.jpg'
      },
      {
        id: 'hot-choco',
        name: 'Hot Chocolate',
        description: 'Decadent Belgian chocolate topped with marshmallows.',
        price: '£4.00',
        priceValue: 4.00,
        image: '/30/mars.jpg',
        badge: 'Comfort'
      }
    ]
  },
  {
    id: 'bakery',
    title: 'Bakery & Pastries',
    subtitle: '',
    items: [
      {
        id: 'butter-croissant',
        name: 'Butter Croissant',
        description: 'Flaky, golden, and freshly baked French style pastry.',
        price: '£2.80',
        priceValue: 2.80,
        image: '/30/cr.jpg',
        badge: 'Fresh'
      },
      {
        id: 'almond-croissant',
        name: 'Almond Croissant',
        description: 'Filled with rich almond frangipane and topped with flakes.',
        price: '£3.50',
        priceValue: 3.50,
        image: '/30/almond.jpg'
      },
      {
        id: 'muffin',
        name: 'Blueberry Muffin',
        description: 'Soft sponge packed with juicy blueberries and a crumb topping.',
        price: '£3.00',
        priceValue: 3.00,
        image: '/30/muffin.jpg'
      },
      {
        id: 'brownie',
        name: 'Chocolate Brownie',
        description: 'Fudgy, rich dark chocolate square with a crispy crust.',
        price: '£3.20',
        priceValue: 3.20,
        image: '/30/brownie.jpg'
      }
    ]
  },
  {
    id: 'breakfast-lunch',
    title: 'Breakfast & Lunch',
    subtitle: '',
    items: [
      {
        id: 'avocado-toast',
        name: 'Avocado & Poached Egg Toast',
        description: 'Smashed avocado, chilli flakes, and free-range egg on sourdough.',
        price: '£7.50',
        priceValue: 7.50,
        image: '/30/3-1.jpg',
        badge: 'Chef Choice'
      },
      {
        id: 'smoked-salmon-bagel',
        name: 'Smoked Salmon & Cream Cheese Bagel',
        description: 'Fresh bagel layered with creamy cheese, smoked salmon, and dill.',
        price: '£7.20',
        priceValue: 7.20,
        image: '/30/3-2.jpg',
        badge: 'Popular'
      },
      {
        id: 'chicken-panini',
        name: 'Chicken & Pesto Panini',
        description: 'Grilled chicken breast, basil pesto, and mozzarella.',
        price: '£6.80',
        priceValue: 6.80,
        image: '/30/3-3.jpg'
      }
    ]
  },
  {
    id: 'cold-drinks',
    title: 'Cold Drinks',
    subtitle: '',
    items: [
      {
        id: 'iced-latte',
        name: 'Iced Latte',
        description: 'Double shot espresso poured over cold milk and ice cubes.',
        price: '£4.20',
        priceValue: 4.20,
        image: '/30/401.jpg',
        badge: 'Refreshing'
      },
      {
        id: 'iced-matcha',
        name: 'Iced Matcha Green Tea',
        description: 'Premium ceremonial grade Japanese matcha over ice and milk.',
        price: '£4.50',
        priceValue: 4.50,
        image: '/30/403.jpg'
      },
      {
        id: 'orange-juice',
        name: 'Fresh Orange Juice',
        description: '100% freshly squeezed sweet oranges, chilled to perfection.',
        price: '£3.50',
        priceValue: 3.50,
        image: '/30/404.jpg'
      }
    ]
  }
];

interface CartItem {
  id: string;
  name: string;
  price: string;
  priceValue: number;
  image: string;
  quantity: number;
}

interface PaidExitPass {
  orderId: string;
  items: CartItem[];
  itemsSummary: string;
  totalAmount: number;
  cardLast4: string;
  paidAt: string;
}

export default function CafeMenuPage() {
  const [activeCategory, setActiveCategory] = useState<string>('hot-drinks');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState<boolean>(false);
  const [isSquareModalOpen, setIsSquareModalOpen] = useState<boolean>(false);
  const [paidExitPass, setPaidExitPass] = useState<PaidExitPass | null>(null);
  const [paymentSuccessToast, setPaymentSuccessToast] = useState<string | null>(null);

  const currentCategoryData = CAFE_MENU_DATA.find((cat) => cat.id === activeCategory) || CAFE_MENU_DATA[0];

  const addToCart = (item: { id: string; name: string; price: string; priceValue: number; image?: string }) => {
    setCart((prevCart) => {
      const existing = prevCart.find((c) => c.id === item.id);
      if (existing) {
        return prevCart.map((c) => (c.id === item.id ? { ...c, quantity: c.quantity + 1 } : c));
      }
      return [
        ...prevCart,
        {
          id: item.id,
          name: item.name,
          price: item.price,
          priceValue: item.priceValue,
          image: item.image || '/30/white.jpg',
          quantity: 1,
        },
      ];
    });
  };

  const decreaseQuantity = (id: string) => {
    setCart((prevCart) => {
      const existing = prevCart.find((c) => c.id === id);
      if (existing && existing.quantity > 1) {
        return prevCart.map((c) => (c.id === id ? { ...c, quantity: c.quantity - 1 } : c));
      }
      return prevCart.filter((c) => c.id !== id);
    });
  };

  const removeItemCompletely = (id: string) => {
    setCart((prevCart) => prevCart.filter((c) => c.id !== id));
  };

  const totalItemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.priceValue * item.quantity, 0);

  const handlePaymentSuccess = async (orderId: string, cardLast4: string) => {
    const purchasedItems = [...cart];
    const itemsSummary = purchasedItems.map((item) => `${item.quantity}x ${item.name}`).join(', ');
    const amountToSave = totalPrice;
    const paidAt = new Date().toLocaleString('en-GB', {
      day: '2-digit',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    });

    setPaidExitPass({
      orderId,
      items: purchasedItems,
      itemsSummary,
      totalAmount: amountToSave,
      cardLast4,
      paidAt,
    });

    setCart([]);
    setIsSquareModalOpen(false);
    setIsCartDrawerOpen(false);

    setPaymentSuccessToast(`Order #${orderId} Paid (£${amountToSave.toFixed(2)})!`);
    setTimeout(() => setPaymentSuccessToast(null), 4000);

    try {
      await fetch('/api/cafe-orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          orderId,
          shopId: SHOP_ID,
          itemsSummary,
          totalAmount: amountToSave,
          cardLast4,
        }),
      });
    } catch (err) {
      console.error('Error saving cafe order to Firestore:', err);
    }
  };

  return (
    <div className="w-full h-dvh bg-stone-50 text-stone-900 grid grid-rows-[auto_1fr_auto] antialiased selection:bg-amber-400 selection:text-stone-950 overflow-hidden relative">
      <style jsx>{`
        @keyframes colorShift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animated-shop-name {
          background: linear-gradient(270deg, #00f2fe, #4facfe, #00ff87, #ff007f, #00f2fe);
          background-size: 400% 400%;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: colorShift 5s ease infinite;
        }
        .animated-review-text {
          background: linear-gradient(270deg, #ffd700, #ff4500, #00ffff, #ff1493, #ffd700);
          background-size: 400% 400%;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: colorShift 5s ease infinite;
        }
      `}</style>

      {paymentSuccessToast && (
        <div className="fixed top-16 left-1/2 -translate-x-1/2 z-50 bg-emerald-600 text-white px-4 py-2.5 rounded-full shadow-xl text-xs font-black flex items-center gap-2 animate-bounce">
          <span>✅</span>
          <span>{paymentSuccessToast}</span>
        </div>
      )}

      {/* HEADER & CATEGORY TABS */}
      <div className="w-full bg-white shadow-md z-30 flex-shrink-0">
        <header className="bg-[#3e2723] text-stone-100 px-4 py-3.5 border-b border-[#4e342e] w-full">
          <div className="flex items-center justify-between w-full">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-transparent border border-amber-500/30 flex items-center justify-center text-amber-400 text-base shadow-sm flex-shrink-0">
                ☕
              </div>
              <div className="min-w-0">
                <h1 className="text-sm font-black tracking-widest uppercase animated-shop-name leading-none truncate">
                  Astral Café
                </h1>
                <p className="text-[10px] text-amber-200/70 font-medium mt-1 tracking-tight truncate">
                  8 Regency St, SW1P 2EB
                </p>
              </div>
            </div>

            {totalItemsCount > 0 && (
              <button
                onClick={() => setIsCartDrawerOpen(true)}
                className="bg-amber-400 hover:bg-amber-300 text-stone-950 px-3 py-1.5 rounded-full text-xs font-black flex items-center gap-1.5 shadow-md transition-all active:scale-95 cursor-pointer"
              >
                <span>🛒 Cart</span>
                <span className="bg-stone-950 text-amber-300 px-1.5 py-0.5 rounded-full text-[10px]">
                  {totalItemsCount}
                </span>
              </button>
            )}
          </div>
        </header>

        <div className="bg-stone-200 border-b border-stone-300 w-full">
          <div className="grid grid-cols-2 gap-0 w-full">
            {CAFE_MENU_DATA.map((cat, idx) => {
              const isActive = cat.id === activeCategory;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`w-full py-3 px-2 text-xs font-bold tracking-wide transition-all text-center truncate cursor-pointer select-none ${
                    idx % 2 === 0 ? 'border-r border-stone-300' : ''
                  } ${idx < 2 ? 'border-b border-stone-300' : ''} ${
                    isActive ? 'bg-[#3e2723] text-amber-100 font-black shadow-inner' : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                  }`}
                >
                  {cat.title}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* MAIN MENU LIST */}
      <main className="w-full overflow-y-auto bg-stone-50 px-3 py-3 space-y-3 z-10 pb-28">
        <div className="space-y-3">
          {currentCategoryData.items.map((item) => {
            const cartItem = cart.find((c) => c.id === item.id);
            const qty = cartItem ? cartItem.quantity : 0;

            return (
              <div key={item.id} className="group bg-white border border-stone-200 hover:border-amber-400 rounded-2xl flex items-stretch h-32 shadow-xs transition-all overflow-hidden">
                <div className="relative w-28 h-full bg-stone-100 flex-shrink-0">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover rounded-l-2xl" />
                </div>

                <div className="flex-1 min-w-0 p-3.5 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-1 mb-1">
                      <h3 className="text-xs sm:text-sm font-extrabold text-stone-900 truncate">{item.name}</h3>
                      {item.badge && (
                        <span className="text-[9px] font-extrabold uppercase bg-amber-50 text-amber-800 border border-amber-200 px-2 py-0.5 rounded-md">
                          {item.badge}
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-stone-600 line-clamp-2">{item.description}</p>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-sm font-black text-stone-900">{item.price}</span>

                    {qty === 0 ? (
                      <button
                        onClick={() => addToCart(item)}
                        className="bg-stone-900 hover:bg-stone-800 text-amber-300 px-3.5 py-1.5 rounded-xl text-xs font-black active:scale-95 cursor-pointer shadow-xs transition-all"
                      >
                        + Add
                      </button>
                    ) : (
                      <div className="flex items-center gap-2 bg-stone-100 border border-stone-300 rounded-xl px-2 py-1 shadow-inner">
                        <button
                          onClick={() => decreaseQuantity(item.id)}
                          className="w-6 h-6 bg-white border border-stone-300 text-stone-800 font-bold rounded-lg flex items-center justify-center active:scale-90 cursor-pointer shadow-xs"
                        >
                          -
                        </button>
                        <span className="text-xs font-black text-stone-900 w-4 text-center">{qty}</span>
                        <button
                          onClick={() => addToCart(item)}
                          className="w-6 h-6 bg-stone-900 text-amber-300 font-black rounded-lg flex items-center justify-center active:scale-90 cursor-pointer shadow-xs"
                        >
                          +
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </main>

      {/* FOOTER & REVIEW */}
      <footer className="w-full bg-stone-950 text-stone-100 p-3.5 z-30 border-t border-stone-800 shadow-2xl flex-shrink-0 space-y-2.5">
        {cart.length > 0 && (
          <div className="bg-stone-900 border border-stone-800 rounded-2xl p-3.5 flex items-center justify-between shadow-lg">
            <div>
              <p className="text-[10px] uppercase tracking-wider text-amber-400 font-extrabold">
                {totalItemsCount} {totalItemsCount === 1 ? 'Item' : 'Items'} Selected
              </p>
              <p className="text-base font-black text-white">Total: £{totalPrice.toFixed(2)}</p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setIsCartDrawerOpen(true)}
                className="bg-amber-400 hover:bg-amber-300 text-stone-950 font-black px-5 py-2.5 rounded-xl text-xs uppercase tracking-wider cursor-pointer shadow-lg transition-all active:scale-95"
              >
                Checkout Now
              </button>
            </div>
          </div>
        )}

        <a
          href="https://search.google.com/local/writereview?placeid=ChIJsxvXmt0EdkgRhuFj9XuiBk0"
          target="_blank"
          rel="noopener noreferrer"
          className="w-full bg-white hover:bg-stone-100 text-stone-950 font-extrabold py-3 px-4 rounded-xl text-[11px] uppercase tracking-wider flex items-center justify-center gap-2 shadow-md cursor-pointer transition-all"
        >
          <svg className="w-4 h-4 text-rose-600 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <span className="font-black text-xs tracking-wider animated-review-text">📍 Leave a Google Review</span>
        </a>
      </footer>

      {/* CART DRAWER */}
      {isCartDrawerOpen && (
        <div className="fixed inset-0 bg-black/60 z-50 flex justify-end backdrop-blur-xs">
          <div className="w-full max-w-sm bg-white h-full flex flex-col shadow-2xl animate-in slide-in-from-right duration-200">
            <div className="p-4 bg-[#3e2723] text-white flex justify-between items-center">
              <h2 className="font-bold text-xs uppercase tracking-wider">Your Cart (£{totalPrice.toFixed(2)})</h2>
              <button onClick={() => setIsCartDrawerOpen(false)} className="text-stone-300 hover:text-white font-bold text-lg px-2 cursor-pointer">
                ✕
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {cart.map((item) => (
                <div key={item.id} className="flex justify-between items-center border-b pb-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-11 h-11 rounded-xl object-cover border border-stone-200 flex-shrink-0"
                    />
                    <div className="min-w-0">
                      <h4 className="font-bold text-xs text-stone-900 truncate">{item.name}</h4>
                      <p className="text-xs text-stone-500">{item.price} each</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <button onClick={() => decreaseQuantity(item.id)} className="w-6 h-6 bg-stone-100 border border-stone-300 rounded font-bold text-xs cursor-pointer flex items-center justify-center">
                      -
                    </button>
                    <span className="text-xs font-bold w-4 text-center">{item.quantity}</span>
                    <button onClick={() => addToCart({ id: item.id, name: item.name, price: item.price, priceValue: item.priceValue, image: item.image })} className="w-6 h-6 bg-stone-900 text-amber-300 rounded font-bold text-xs cursor-pointer flex items-center justify-center">
                      +
                    </button>
                    <button onClick={() => removeItemCompletely(item.id)} className="ml-2 text-rose-500 hover:text-rose-700 text-xs font-bold cursor-pointer" title="Remove">
                      🗑️
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-4 border-t bg-stone-50 space-y-3">
              <div className="flex justify-between font-black text-sm text-stone-900">
                <span>Total Due:</span>
                <span>£{totalPrice.toFixed(2)}</span>
              </div>
              <button
                onClick={() => {
                  setIsCartDrawerOpen(false);
                  setIsSquareModalOpen(true);
                }}
                className="w-full bg-amber-400 hover:bg-amber-300 text-stone-950 font-black py-3.5 rounded-xl text-xs uppercase tracking-wider shadow-md cursor-pointer transition-all active:scale-95"
              >
                Proceed to Secure Checkout →
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SQUARE CHECKOUT MODAL COMPONENT */}
      <SquareCheckoutModal
        isOpen={isSquareModalOpen}
        onClose={() => setIsSquareModalOpen(false)}
        cart={cart}
        totalPrice={totalPrice}
        onPaymentSuccess={handlePaymentSuccess}
      />

      {/* FULL WIDTH & FULL HEIGHT WHITE PAID SCREEN */}
      {paidExitPass && (
        <div className="fixed inset-0 z-50 w-screen h-dvh bg-white text-stone-900 grid grid-rows-[auto_1fr_auto] overflow-hidden">
          <div className="w-full bg-emerald-50 border-b border-emerald-200 px-4 sm:px-8 py-4 sm:py-6 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-emerald-600 text-white flex items-center justify-center text-3xl sm:text-4xl font-black shadow-sm flex-shrink-0">
                ✓
              </div>
              <div>
                <div className="inline-flex items-center gap-2 bg-white border border-emerald-300 text-emerald-700 px-3.5 py-1 rounded-full text-sm sm:text-base font-black uppercase tracking-wider">
                  <span>● Order Paid • Show Staff</span>
                </div>
                <p className="text-sm sm:text-base font-extrabold text-stone-700 mt-1">
                  Astral Café • Order <span className="text-stone-950 font-black">#{paidExitPass.orderId}</span>
                </p>
              </div>
            </div>

            <div className="text-left sm:text-right">
              <p className="text-xs sm:text-sm font-bold text-stone-500">
                {paidExitPass.paidAt}
              </p>
              <p className="text-xs sm:text-sm font-black text-emerald-700">
                Verified Card •••• {paidExitPass.cardLast4}
              </p>
            </div>
          </div>

          <div className="w-full overflow-y-auto px-4 sm:px-8 py-5 sm:py-7 bg-white space-y-6">
            <div className="border-b border-stone-200 pb-5 text-center space-y-2">
              <h2 className="text-2xl sm:text-4xl font-black uppercase tracking-wider text-stone-950 text-center">
                Paid For ({paidExitPass.items.reduce((s, i) => s + i.quantity, 0)} Items)
              </h2>

              <div className="pt-1 text-center">
                <p className="text-sm sm:text-base font-black uppercase tracking-wider text-stone-600 text-center">
                  Total Amount Paid
                </p>
                <p className="text-4xl sm:text-6xl font-black text-stone-950 tracking-tight mt-0.5 text-center">
                  £{paidExitPass.totalAmount.toFixed(2)}
                </p>
              </div>

              <p className="text-xs sm:text-sm font-bold text-stone-400 text-center pt-1">
                8 Regency St, SW1P 2EB
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4 w-full">
              {paidExitPass.items.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-3.5 bg-stone-50 border border-stone-200 rounded-2xl p-3 sm:p-4"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border border-stone-200 bg-white flex-shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="text-base sm:text-lg font-black text-stone-950 truncate">
                        {item.name}
                      </p>
                      <p className="text-sm sm:text-base font-extrabold text-emerald-700 mt-0.5">
                        {item.quantity} × {item.price}
                      </p>
                    </div>
                  </div>

                  <span className="text-base sm:text-lg font-black text-stone-950 flex-shrink-0">
                    £{(item.priceValue * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="w-full bg-stone-50 border-t border-stone-200 px-4 sm:px-8 py-4 sm:py-5">
            <button
              type="button"
              onClick={() => setPaidExitPass(null)}
              className="w-full py-4 sm:py-5 px-8 rounded-2xl bg-[#3e2723] hover:bg-[#2c1d1a] text-amber-300 text-base sm:text-lg font-black uppercase tracking-wider shadow-md cursor-pointer active:scale-[0.98] transition-all"
            >
              Done • Back to Menu
            </button>
          </div>
        </div>
      )}
    </div>
  );
}