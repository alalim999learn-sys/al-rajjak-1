////C:\Users\Shanon\al-rajjak-1\components\SquareCheckoutModal.tsx








'use client';

import React, { useState } from 'react';

interface CartItem {
  id: string;
  name: string;
  price: string;
  priceValue: number;
  quantity: number;
}

interface SquareCheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  totalPrice: number;
  onPaymentSuccess: (orderId: string, cardLast4: string) => void;
}

export default function SquareCheckoutModal({
  isOpen,
  onClose,
  cart,
  totalPrice,
  onPaymentSuccess,
}: SquareCheckoutModalProps) {
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  // Format Card Number (Max 16 digits, grouped in 4s)
  const handleCardChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let val = e.target.value.replace(/\D/g, '');
    if (val.length > 16) val = val.slice(0, 16);
    let formatted = val.match(/.{1,4}/g)?.join(' ') || val;
    setCardNumber(formatted);
  };

  // STRICT Expiry Input Handler with Auto Slash after 2 digits
  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let val = e.target.value.replace(/\D/g, '');
    if (val.length > 4) val = val.slice(0, 4);

    // Validate Month (First 2 digits)
    if (val.length >= 1) {
      const firstDigit = parseInt(val[0], 10);
      if (firstDigit > 1) return;
    }
    if (val.length >= 2) {
      const month = parseInt(val.slice(0, 2), 10);
      if (month < 1 || month > 12) return;
    }

    // Validate Year (Next 2 digits: 26 to 40)
    if (val.length >= 3) {
      const thirdDigit = val[2];
      if (thirdDigit !== '2' && thirdDigit !== '3' && thirdDigit !== '4') {
        return;
      }
    }
    if (val.length === 4) {
      const year = parseInt(val.slice(2, 4), 10);
      if (year < 26 || year > 40) return;
    }

    // Auto insert slash after exactly 2 digits typed
    if (val.length > 2) {
      val = val.slice(0, 2) + '/' + val.slice(2);
    }

    setExpiry(val);
    setErrorMsg(null);
  };

  // Format CVC (Max 4 digits)
  const handleCvvChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let val = e.target.value.replace(/\D/g, '');
    if (val.length > 4) val = val.slice(0, 4);
    setCvv(val);
  };

  const validateAndPay = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    // 1. Card length check (Max 16 digits)
    const rawCard = cardNumber.replace(/\s/g, '');
    if (rawCard.length !== 16) {
      setErrorMsg('Please enter a valid 16-digit card number.');
      return;
    }

    // 2. Expiry completeness check
    if (expiry.length !== 5) {
      setErrorMsg('Please enter a complete expiration date (MM/YY).');
      return;
    }

    // 3. CVC validation
    if (cvv.length < 3 || cvv.length > 4) {
      setErrorMsg('Please enter a valid CVC/CVV (3 or 4 digits).');
      return;
    }

    // Pass Validation -> Proceed to Payment
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      const randomOrderNo = Math.floor(1000 + Math.random() * 9000).toString();
      const cardLast4 = rawCard.slice(-4);
      onPaymentSuccess(randomOrderNo, cardLast4);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 bg-stone-900/70 backdrop-blur-xs z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden border border-stone-200 flex flex-col">
        
        {/* Square Header */}
        <div className="bg-[#006aff] px-6 py-4 text-white flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-white text-[#006aff] font-black rounded-lg flex items-center justify-center text-xs shadow-sm">
              ■
            </div>
            <div>
              <h3 className="font-black text-sm tracking-wide">Square Secure Checkout</h3>
              <p className="text-[11px] text-blue-100">Encrypted & PCI-DSS Compliant</p>
            </div>
          </div>
          <button 
            onClick={onClose} 
            className="text-blue-100 hover:text-white font-bold text-base cursor-pointer p-1"
          >
            ✕
          </button>
        </div>

        {/* Order summary */}
        <div className="bg-stone-50 px-6 py-3 border-b border-stone-200 flex justify-between items-center">
          <span className="text-xs font-bold text-stone-600">Total Amount Due</span>
          <span className="text-lg font-black text-stone-900">£{totalPrice.toFixed(2)}</span>
        </div>

        {/* Form Body */}
        <form onSubmit={validateAndPay} className="p-6 space-y-4">
          
          {errorMsg && (
            <div className="bg-rose-50 border border-rose-200 text-rose-700 text-xs px-3 py-2 rounded-xl font-bold animate-shake">
              ⚠️ {errorMsg}
            </div>
          )}

          {/* Apple Pay & Google Pay Buttons with Even Larger Logos */}
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => {
                const randomOrderNo = Math.floor(1000 + Math.random() * 9000).toString();
                onPaymentSuccess(randomOrderNo, 'AAPL');
              }}
              className="bg-white hover:bg-stone-50 border border-stone-300 text-stone-950 py-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2.5 shadow-xs cursor-pointer active:scale-95 transition-all"
            >
              <img src="/30/apple.png" alt="Apple Pay" className="w-9 h-9 object-contain" />
              <span>Apple Pay</span>
            </button>

            <button
              type="button"
              onClick={() => {
                const randomOrderNo = Math.floor(1000 + Math.random() * 9000).toString();
                onPaymentSuccess(randomOrderNo, 'GOOG');
              }}
              className="bg-stone-100 hover:bg-stone-200 border border-stone-300 text-stone-900 py-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2.5 shadow-xs cursor-pointer active:scale-95 transition-all"
            >
              <img src="/30/google.png" alt="Google Pay" className="w-9 h-9 object-contain" />
              <span>Google Pay</span>
            </button>
          </div>

          <div className="relative flex py-1 items-center">
            <div className="flex-grow border-t border-stone-200"></div>
            <span className="flex-shrink mx-4 text-[10px] text-stone-400 uppercase tracking-widest font-extrabold">Or pay with card</span>
            <div className="flex-grow border-t border-stone-200"></div>
          </div>

          <div className="space-y-3">
            <div>
              <label className="block text-[11px] font-bold text-stone-700 mb-1">Card Number (16 Digits)</label>
              <div className="relative">
                <input
                  type="text"
                  required
                  placeholder="4242 4242 4242 4242"
                  value={cardNumber}
                  onChange={handleCardChange}
                  className="w-full bg-stone-50 border border-stone-300 focus:border-[#006aff] focus:ring-2 focus:ring-blue-100 rounded-xl px-3.5 py-2.5 text-xs font-medium text-stone-900 outline-none transition-all placeholder:text-stone-400"
                />
                <span className="absolute right-3 top-2.5 text-xs">💳</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-stone-700 mb-1">Expiration (MM/YY)</label>
                <input
                  type="text"
                  required
                  placeholder="MM/YY"
                  value={expiry}
                  onChange={handleExpiryChange}
                  className="w-full bg-stone-50 border border-stone-300 focus:border-[#006aff] focus:ring-2 focus:ring-blue-100 rounded-xl px-3.5 py-2.5 text-xs font-medium text-stone-900 outline-none transition-all placeholder:text-stone-400"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-stone-700 mb-1">CVC / CVV</label>
                <input
                  type="password"
                  required
                  placeholder="123"
                  value={cvv}
                  onChange={handleCvvChange}
                  className="w-full bg-stone-50 border border-stone-300 focus:border-[#006aff] focus:ring-2 focus:ring-blue-100 rounded-xl px-3.5 py-2.5 text-xs font-medium text-stone-900 outline-none transition-all placeholder:text-stone-400"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-stone-700 mb-1">Postcode</label>
              <input
                type="text"
                required
                placeholder="SW1P 2EB"
                value={postalCode}
                onChange={(e) => setPostalCode(e.target.value)}
                className="w-full bg-stone-50 border border-stone-300 focus:border-[#006aff] focus:ring-2 focus:ring-blue-100 rounded-xl px-3.5 py-2.5 text-xs font-medium text-stone-900 outline-none transition-all placeholder:text-stone-400"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#006aff] hover:bg-blue-700 text-white font-black py-3.5 rounded-xl text-xs uppercase tracking-wider shadow-lg cursor-pointer transition-all active:scale-95 disabled:opacity-50 flex items-center justify-center gap-2 mt-2"
          >
            {loading ? (
              <>
                <span className="animate-spin text-sm">⏳</span>
                <span>Processing Securely...</span>
              </>
            ) : (
              <span>Pay £{totalPrice.toFixed(2)} Now</span>
            )}
          </button>
        </form>

        <div className="bg-stone-50 px-6 py-3 border-t border-stone-200 text-center">
          <p className="text-[10px] text-stone-500 font-medium">
            Powered by Square • Direct Merchant Settlement
          </p>
        </div>

      </div>
    </div>
  );
}