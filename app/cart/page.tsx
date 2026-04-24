'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCart } from '@/context/CartContext';
import CartItem from '@/components/CartItem';
import SummaryBox from '@/components/SummaryBox';
import Footer from '@/components/layout/Footer';

export default function CartPage() {
  const { cart, cartCount } = useCart();
  const router = useRouter();

  if (cart.length === 0) {
    return (
      <>
        <div className="max-w-md mx-auto px-6 py-32 text-center">
          <p className="font-display text-[2.6rem] font-light text-mocha/25 mb-5">Your cart is empty</p>
          <p className="text-[0.9rem] text-mocha/45 mb-12 leading-[1.9]">
            Looks like you haven&apos;t added anything yet.<br />Start with something beautiful.
          </p>
          <Link
            href="/shop"
            className="inline-block bg-terracotta text-cream px-12 py-5 rounded-full text-sm font-semibold tracking-[0.06em] shadow-btn hover:shadow-btn-hover hover:-translate-y-0.5 transition-all duration-200"
          >
            Browse the Collection
          </Link>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <div className="max-w-6xl mx-auto px-6 py-20 md:py-28">
        <h1 className="font-display text-[clamp(2.6rem,5vw,3.8rem)] font-light text-espresso leading-[1.04] mb-3">Your Cart</h1>
        <p className="text-[0.875rem] text-mocha/45 mb-14 tracking-[0.04em]">
          {cartCount} {cartCount === 1 ? 'item' : 'items'} in your bag
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-8 items-start">
          <div className="flex flex-col gap-5">
            {cart.map(({ product, qty }) => (
              <CartItem key={product.id} product={product} qty={qty} />
            ))}
          </div>

          <div className="lg:sticky lg:top-[calc(80px+24px)]">
            <SummaryBox
              showCheckoutButton
              onCheckout={() => router.push('/checkout')}
            />
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
