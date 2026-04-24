'use client';
import { useCart } from '@/context/CartContext';

interface SummaryBoxProps {
  showCheckoutButton?: boolean;
  onCheckout?: () => void;
}

export default function SummaryBox({ showCheckoutButton, onCheckout }: SummaryBoxProps) {
  const { cartTotal } = useCart();
  const shipping = cartTotal >= 499 ? 0 : 40;
  const total = cartTotal + shipping;

  return (
    <div className="bg-white rounded-2xl p-7 border border-espresso/5 shadow-card">
      <h3 className="font-display text-[1.2rem] font-medium text-espresso mb-7">Order Summary</h3>
      <div className="flex justify-between text-[0.875rem] text-mocha/55 mb-4">
        <span>Subtotal</span>
        <span>₹{cartTotal}</span>
      </div>
      <div className="flex justify-between text-[0.875rem] text-mocha/55 mb-4">
        <span>Shipping</span>
        <span>{shipping === 0 ? 'Free' : `₹${shipping}`}</span>
      </div>
      <div className="flex justify-between text-base font-semibold text-espresso pt-5 border-t border-espresso/6 mt-2">
        <span>Total</span>
        <span className="text-terracotta font-display text-[1.1rem]">₹{total}</span>
      </div>
      {showCheckoutButton && (
        <button
          onClick={onCheckout}
          className="w-full mt-7 py-[1.1rem] bg-espresso text-cream rounded-full text-sm font-semibold tracking-[0.06em]
                     hover:opacity-90 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
        >
          Proceed to Checkout
        </button>
      )}
    </div>
  );
}
