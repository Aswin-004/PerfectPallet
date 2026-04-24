'use client';

interface QtyControlProps {
  qty: number;
  onIncrease: () => void;
  onDecrease: () => void;
  size?: 'sm' | 'md';
}

export default function QtyControl({ qty, onIncrease, onDecrease, size = 'md' }: QtyControlProps) {
  const btnCls = size === 'sm' ? 'w-[30px] h-[30px] text-base' : 'w-[36px] h-[36px] text-lg';
  const numCls = size === 'sm' ? 'min-w-[28px] text-sm' : 'min-w-[36px] text-base';

  return (
    <div className="flex items-center border border-espresso/12 rounded-full overflow-hidden bg-white">
      <button
        onClick={onDecrease}
        className={`${btnCls} flex items-center justify-center text-espresso/70 hover:bg-peach/60 transition-colors duration-200`}
        aria-label="Decrease quantity"
      >
        −
      </button>
      <span className={`${numCls} text-center font-semibold text-espresso`}>{qty}</span>
      <button
        onClick={onIncrease}
        className={`${btnCls} flex items-center justify-center text-espresso/70 hover:bg-peach/60 transition-colors duration-200`}
        aria-label="Increase quantity"
      >
        +
      </button>
    </div>
  );
}
