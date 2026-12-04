import { useState } from 'react';
import { Heart, Menu, Search, ShoppingBag, User, X } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  wishlistCount: number;
  onOpenCart: () => void;
  onOpenSearch: () => void;
  onSelectCategory: (category: string) => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#hero' },
  { label: 'Shop', href: '#best-sellers' },
  { label: 'Skin Care', href: '#best-sellers', filter: 'Skin Care' },
  { label: 'Makeup', href: '#best-sellers', filter: 'Make Up' },
  { label: 'Hair Care', href: '#best-sellers', filter: 'Hair Care' },
  { label: 'About Us', href: '#about-us' },
  { label: 'Blogs', href: '#blogs' },
];

export function BrandLogo() {
  return (
    <a href="#hero" className="inline-flex items-center gap-2.5 focus-visible:rounded-lg">
      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1C3E22] text-white">
        {/* Stylized beauty serum bottle & botanical leaf emblem */}
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
          <rect x="8.5" y="9" width="7" height="10" rx="2" fill="currentColor" fillOpacity="0.2" />
          <path d="M10.5 9V6.5h3V9M12 6.5V4M10 4h4" strokeLinecap="round" />
          <path d="M15.5 14c1.5-1.5 3-1 3.5-3-1.8 0-3 1-3.5 3z" fill="#B88E4A" stroke="none" />
        </svg>
      </span>
      <span className="text-[19px] font-bold tracking-[-0.02em] text-[#1B1B1B]">
        Beauty Shop<span className="text-[#B88E4A]">.</span>
      </span>
    </a>
  );
}

export function Navbar({
  cartCount,
  wishlistCount,
  onOpenCart,
  onOpenSearch,
  onSelectCategory,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (filter?: string) => {
    if (filter) {
      onSelectCategory(filter);
    }
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#EFEFEF] bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-[70px] max-w-[1240px] items-center justify-between px-4 sm:px-6">
        <BrandLogo />

        {/* Desktop Nav */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((item, idx) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => handleNavClick(item.filter)}
              className={`text-[14px] font-medium transition-colors duration-200 hover:text-[#1C3E22] ${
                idx === 0 ? 'font-semibold text-[#1B1B1B]' : 'text-[#4F4F4F]'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Icon Actions */}
        <div className="flex items-center gap-1 sm:gap-2">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search products"
            className="flex h-10 w-10 items-center justify-center rounded-full text-[#1B1B1B] transition-colors hover:bg-[#F5F5F5]"
          >
            <Search className="h-[18px] w-[18px]" strokeWidth={1.75} />
          </button>

          <a
            href="#best-sellers"
            aria-label={`Wishlist (${wishlistCount} saved items)`}
            className="relative flex h-10 w-10 items-center justify-center rounded-full text-[#1B1B1B] transition-colors hover:bg-[#F5F5F5]"
          >
            <Heart className="h-[18px] w-[18px]" strokeWidth={1.75} />
            {wishlistCount > 0 && (
              <span className="absolute right-1.5 top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#B88E4A] px-1 text-[10px] font-bold text-white tabular-nums">
                {wishlistCount}
              </span>
            )}
          </a>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Open shopping bag (${cartCount} items)`}
            className="relative flex h-10 w-10 items-center justify-center rounded-full text-[#1B1B1B] transition-colors hover:bg-[#F5F5F5]"
          >
            <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.75} />
            {cartCount > 0 && (
              <span className="absolute right-1.5 top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#1C3E22] px-1 text-[10px] font-bold text-white tabular-nums">
                {cartCount}
              </span>
            )}
          </button>

          <a
            href="#newsletter"
            aria-label="Customer account"
            className="hidden h-10 w-10 items-center justify-center rounded-full text-[#1B1B1B] transition-colors hover:bg-[#F5F5F5] sm:flex"
          >
            <User className="h-[18px] w-[18px]" strokeWidth={1.75} />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="flex h-10 w-10 items-center justify-center rounded-full text-[#1B1B1B] hover:bg-[#F5F5F5] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#EFEFEF] bg-white px-4 py-4 lg:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  onClick={() => handleNavClick(item.filter)}
                  className="block rounded-xl px-3 py-2.5 text-[15px] font-medium text-[#1B1B1B] hover:bg-[#F5F5F5]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
