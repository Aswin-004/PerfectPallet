'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useCart } from '@/context/CartContext';
import Footer from '@/components/layout/Footer';

interface FormData {
  name: string;
  phone: string;
  address: string;
}

export default function CheckoutPage() {
  const { cart, cartTotal, clearCart } = useCart();
  const [form, setForm] = useState<FormData>({ name: '', phone: '', address: '' });
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [success, setSuccess] = useState(false);

  const shipping = cartTotal >= 499 ? 0 : 40;
  const total = cartTotal + shipping;

  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    document.body.appendChild(script);
    return () => { document.body.removeChild(script); };
  }, []);

  function validate() {
    const e: Partial<FormData> = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!/^\d{10}$/.test(form.phone.trim())) e.phone = 'Enter a valid 10-digit number';
    if (!form.address.trim()) e.address = 'Address is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handlePay() {
    if (!validate()) return;
    const rzpKey = process.env.NEXT_PUBLIC_RAZORPAY_KEY || 'rzp_test_YourKeyHere';
    const rzp = new (window as any).Razorpay({
      key: rzpKey,
      amount: total * 100,
      currency: 'INR',
      name: 'PurrfectPalette',
      description: 'Handmade accessories',
      handler: () => {
        clearCart();
        setSuccess(true);
      },
      prefill: { name: form.name, contact: form.phone },
      notes: { address: form.address },
      theme: { color: '#2D1B13' },
    });
    rzp.open();
  }

  if (success) {
    return (
      <>
        <div className="max-w-md mx-auto px-6 py-32 text-center">
          <div className="w-20 h-20 rounded-full bg-sage/15 flex items-center justify-center mx-auto mb-8">
            <span className="text-3xl text-sage">✓</span>
          </div>
          <h1 className="font-display text-[2.6rem] font-light text-espresso mb-4">Order Confirmed!</h1>
          <p className="text-[0.9rem] text-mocha/55 leading-[1.9] mb-12">
            Thank you for your order! We&apos;ll start crafting your piece and deliver within 3–5 days.
          </p>
          <Link
            href="/"
            className="inline-block bg-espresso text-cream px-12 py-5 rounded-full text-sm font-semibold tracking-[0.06em] hover:opacity-90 transition-all duration-200"
          >
            Back to Home
          </Link>
        </div>
        <Footer />
      </>
    );
  }

  if (cart.length === 0) {
    return (
      <>
        <div className="max-w-md mx-auto px-6 py-32 text-center">
          <p className="font-display text-[2.4rem] font-light text-mocha/30 mb-6">Nothing to checkout</p>
          <Link href="/shop" className="inline-block bg-espresso text-cream px-12 py-5 rounded-full text-sm font-semibold tracking-[0.06em] mt-4 hover:opacity-90 transition-all duration-200">
            Shop Now
          </Link>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <div className="max-w-6xl mx-auto px-6 py-20 md:py-28 grid grid-cols-1 md:grid-cols-[1.1fr_0.9fr] gap-16 items-start">
        <div>
          <h1 className="font-display text-[clamp(2.6rem,5vw,3.8rem)] font-light text-espresso leading-[1.04] mb-3">Checkout</h1>
          <p className="text-[0.875rem] text-mocha/45 mb-12 leading-[1.9]">Almost there! Fill in your details.</p>

          <div className="space-y-6">
            <div>
              <label className="block text-xs uppercase tracking-[0.18em] text-mocha/40 font-semibold mb-3">Full Name</label>
              <input
                value={form.name}
                onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                placeholder="Your name"
                className="input-field"
              />
              {errors.name && <p className="text-red-500 text-xs mt-2">{errors.name}</p>}
            </div>

            <div>
              <label className="block text-xs uppercase tracking-[0.18em] text-mocha/40 font-semibold mb-3">Phone Number</label>
              <input
                value={form.phone}
                onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                placeholder="10-digit mobile number"
                type="tel"
                className="input-field"
              />
              {errors.phone && <p className="text-red-500 text-xs mt-2">{errors.phone}</p>}
            </div>

            <div>
              <label className="block text-xs uppercase tracking-[0.18em] text-mocha/40 font-semibold mb-3">Delivery Address</label>
              <textarea
                value={form.address}
                onChange={e => setForm(f => ({ ...f, address: e.target.value }))}
                placeholder="Full address with pincode"
                rows={3}
                className="input-field resize-y min-h-[96px] leading-[1.9]"
              />
              {errors.address && <p className="text-red-500 text-xs mt-2">{errors.address}</p>}
            </div>
          </div>

          <button
            onClick={handlePay}
            className="w-full mt-10 py-5 bg-espresso text-cream rounded-full text-sm font-semibold tracking-[0.06em]
                       hover:opacity-90 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200
                       flex items-center justify-center gap-2.5"
          >
            <CardIcon />
            Pay ₹{total}
          </button>
          <p className="text-[0.75rem] text-mocha/35 text-center mt-4 flex items-center justify-center gap-1.5 tracking-wide">
            <span>🔒</span> Secured by Razorpay
          </p>
        </div>

        <div className="bg-white rounded-2xl overflow-hidden border border-espresso/5 shadow-card md:sticky md:top-[calc(80px+24px)]">
          <div className="px-7 py-6 border-b border-espresso/5">
            <h2 className="font-display text-[1.2rem] font-medium text-espresso">Order Summary</h2>
          </div>
          <div className="px-7 py-5 flex flex-col gap-5">
            {cart.map(({ product, qty }) => (
              <div key={product.id} className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-xl flex-shrink-0 relative overflow-hidden bg-parchment">
                  <Image src={product.image} alt={product.name} fill className="object-cover" sizes="56px" />
                </div>
                <div className="flex-1 min-w-0 space-y-0.5">
                  <p className="text-[0.875rem] font-medium text-espresso leading-tight">{product.name}</p>
                  <p className="text-xs text-mocha/40">Qty: {qty}</p>
                </div>
                <span className="text-[0.875rem] font-semibold text-espresso/80 ml-auto flex-shrink-0">₹{product.price * qty}</span>
              </div>
            ))}
          </div>
          <div className="px-7 pb-7 border-t border-espresso/5 flex flex-col gap-3 pt-5">
            <div className="flex justify-between text-[0.875rem] text-mocha/50">
              <span>Subtotal</span>
              <span>₹{cartTotal}</span>
            </div>
            <div className="flex justify-between text-[0.875rem] text-mocha/50">
              <span>Shipping</span>
              <span>{shipping === 0 ? 'Free' : `₹${shipping}`}</span>
            </div>
            <div className="flex justify-between text-base font-semibold text-espresso pt-4 border-t border-espresso/6">
              <span>Total</span>
              <span className="text-terracotta font-display text-[1.1rem]">₹{total}</span>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}

function CardIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
      <line x1="1" y1="10" x2="23" y2="10" />
    </svg>
  );
}
