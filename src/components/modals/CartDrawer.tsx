import { useEffect } from 'react';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import type { CartItem } from '../../hooks/useStoreState';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  subtotal: number;
  onClose: () => void;
  onUpdateQty: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
}

export function CartDrawer({
  isOpen,
  items,
  subtotal,
  onClose,
  onUpdateQty,
  onRemove,
}: CartDrawerProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
    >
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />
      <div className="relative z-10 flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#EEEEEE] px-6 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#1C3E22]" />
            <h2 className="text-[17px] font-bold text-[#1B1B1B]">Your Shopping Bag</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close shopping bag"
            className="flex h-9 w-9 items-center justify-center rounded-full text-[#4F4F4F] hover:bg-[#F5F5F5]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <ShoppingBag className="h-12 w-12 text-[#CCCCCC]" />
              <p className="mt-3 text-[15px] font-semibold text-[#1B1B1B]">
                Your bag is currently empty
              </p>
              <p className="mt-1 text-[13px] text-[#666666]">
                Explore our botanical serums, hair oils, and clean moisturizers.
              </p>
            </div>
          ) : (
            <ul className="space-y-4">
              {items.map(({ product, quantity }) => (
                <li
                  key={product.id}
                  className="flex gap-4 rounded-2xl border border-[#EFEFEF] p-3"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-20 w-20 shrink-0 rounded-xl object-cover bg-[#F5F5F5]"
                  />
                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-[11px] text-[#777777]">{product.category}</p>
                        <h3 className="text-[14px] font-semibold text-[#1B1B1B]">
                          {product.name}
                        </h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemove(product.id)}
                        aria-label={`Remove ${product.name}`}
                        className="text-[#888888] hover:text-[#B91C1C]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-2 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-full border border-[#E6E6E6]">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(product.id, -1)}
                          aria-label={`Decrease ${product.name} quantity`}
                          className="flex h-7 w-7 items-center justify-center text-[#1B1B1B] hover:bg-[#F5F5F5] rounded-l-full"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="px-2.5 text-[12.5px] font-semibold tabular-nums">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(product.id, 1)}
                          aria-label={`Increase ${product.name} quantity`}
                          className="flex h-7 w-7 items-center justify-center text-[#1B1B1B] hover:bg-[#F5F5F5] rounded-r-full"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>

                      <span className="text-[14px] font-bold text-[#1B1B1B] tabular-nums">
                        ${(product.price * quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-[#EEEEEE] bg-[#FAFAFA] px-6 py-5">
            <div className="flex items-center justify-between text-[14px]">
              <span className="text-[#666666]">Subtotal</span>
              <span className="text-[18px] font-bold text-[#1B1B1B] tabular-nums">
                ${subtotal.toFixed(2)}
              </span>
            </div>
            <p className="mt-1 text-[12px] text-[#777777]">
              {subtotal >= 50
                ? 'You unlocked Free Shipping!'
                : `Add $${(50 - subtotal).toFixed(2)} more for Free Shipping.`}
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-4 w-full rounded-full bg-[#1C3E22] py-3 text-[14px] font-semibold text-white transition-colors hover:bg-[#142E19]"
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
