import { useEffect, useState } from 'react';
import { Search, X } from 'lucide-react';
import { ALL_PRODUCTS, type Product } from '../../data/storeData';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
}

export function SearchModal({ isOpen, onClose, onSelectProduct }: SearchModalProps) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const trimmed = query.trim().toLowerCase();
  const matches = trimmed
    ? ALL_PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(trimmed) ||
          p.category.toLowerCase().includes(trimmed),
      )
    : ALL_PRODUCTS.slice(0, 6);

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 p-4 pt-20 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Search Beauty Shop catalog"
    >
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />
      <div className="relative z-10 w-full max-w-xl overflow-hidden rounded-3xl bg-white shadow-2xl">
        <div className="flex items-center gap-3 border-b border-[#EEEEEE] px-5 py-3.5">
          <Search className="h-5 w-5 text-[#777777]" />
          <label htmlFor="catalog-search-input" className="sr-only">
            Search beauty products
          </label>
          <input
            id="catalog-search-input"
            type="search"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search serums, body creams, makeup..."
            className="w-full text-[16px] text-[#1B1B1B] placeholder-[#8C8C8C] focus:outline-none sm:text-[15px]"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-[#F5F5F5]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[380px] overflow-y-auto p-4">
          {matches.length === 0 ? (
            <p className="py-8 text-center text-[14px] text-[#666666]">
              No products found matching &ldquo;{query}&rdquo;.
            </p>
          ) : (
            <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {matches.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectProduct(item);
                      onClose();
                    }}
                    className="flex w-full items-center gap-3 rounded-xl p-2 text-left transition-colors hover:bg-[#F5F5F5]"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-12 w-12 shrink-0 rounded-lg object-cover bg-[#F5F5F5]"
                    />
                    <div className="min-w-0">
                      <div className="truncate text-[13.5px] font-semibold text-[#1B1B1B]">
                        {item.name}
                      </div>
                      <div className="text-[12px] text-[#777777] tabular-nums">
                        {item.category} • ${item.price.toFixed(2)}
                      </div>
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
