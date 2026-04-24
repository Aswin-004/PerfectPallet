'use client';
import Image from 'next/image';
import { useCart } from '@/context/CartContext';
import QtyControl from '@/components/QtyControl';
import { Product } from '@/types/product';

interface CartItemProps {
  product: Product;
  qty: number;
}

export default function CartItem({ product, qty }: CartItemProps) {
  const { updateQty, removeItem } = useCart();

  return (
    <div className="bg-white rounded-2xl p-6 flex gap-6 items-center border border-espresso/5 shadow-card hover:shadow-card-hover transition-all duration-200">
      <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 relative bg-parchment">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover"
          sizes="80px"
        />
      </div>
      <div className="flex-1 min-w-0 space-y-1">
        <p className="text-[0.6rem] uppercase tracking-[0.16em] text-mocha/40 font-semibold">{product.category}</p>
        <p className="font-display text-[1.05rem] font-medium text-espresso truncate">{product.name}</p>
        <p className="font-display text-[0.95rem] font-medium text-terracotta">₹{product.price}</p>
      </div>
      <div className="flex flex-col items-end gap-3 flex-shrink-0">
        <QtyControl
          qty={qty}
          size="sm"
          onIncrease={() => updateQty(product.id, 1)}
          onDecrease={() => updateQty(product.id, -1)}
        />
        <button
          onClick={() => removeItem(product.id)}
          className="text-[0.7rem] text-mocha/35 hover:text-terracotta tracking-wide transition-colors duration-200"
        >
          Remove
        </button>
      </div>
    </div>
  );
}
