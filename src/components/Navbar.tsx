import { useEffect, useState } from 'react';
import { Menu, Phone, ShoppingBag, X } from 'lucide-react';
import { TalaMonogram } from './TalaMonogram';

interface NavbarProps {
  onOpenReservation: () => void;
  onOpenSelection: () => void;
  selectionCount: number;
}

const NAV_LINKS = [
  { href: '#felsefe', label: 'Məkan' },
  { href: '#otaqlar', label: 'Otaqlar' },
  { href: '#menyu', label: 'Menyu' },
  { href: '#axsam', label: 'Təndir & Lounge' },
  { href: '#elaqe', label: 'Əlaqə' },
];

export function Navbar({ onOpenReservation, onOpenSelection, selectionCount }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
          scrolled
            ? 'bg-[#F4EFE6]/95 backdrop-blur-md border-b border-[#1C1B18]/12 py-3.5'
            : 'bg-gradient-to-b from-[#0E1310]/70 via-[#0E1310]/30 to-transparent py-5'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-10">
          <a href="#top" aria-label="TALA Rooms Hotel & Restaurant">
            <TalaMonogram light={!scrolled} compact={scrolled} />
          </a>

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Əsas naviqasiya">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`text-[13px] font-medium tracking-[0.06em] transition-colors duration-300 ${
                  scrolled
                    ? 'text-[#1C1B18]/80 hover:text-[#9A7B4F]'
                    : 'text-[#F4EFE6]/85 hover:text-[#C4A476]'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="tel:+994998624757"
              className={`hidden items-center gap-2 text-[13px] font-medium tabular-price transition-colors xl:inline-flex ${
                scrolled
                  ? 'text-[#5A564D] hover:text-[#1C1B18]'
                  : 'text-[#F4EFE6]/80 hover:text-[#F4EFE6]'
              }`}
            >
              <Phone className="h-3.5 w-3.5 stroke-[1.5]" />
              099 862 47 57
            </a>

            {selectionCount > 0 && (
              <button
                type="button"
                onClick={onOpenSelection}
                className={`relative inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-[12px] font-medium tracking-[0.04em] transition-colors cursor-pointer ${
                  scrolled
                    ? 'border-[#1C1B18]/20 text-[#1C1B18] hover:border-[#9A7B4F]'
                    : 'border-[#F4EFE6]/30 text-[#F4EFE6] hover:border-[#C4A476]'
                }`}
                aria-label="Sifariş planını aç"
              >
                <ShoppingBag className="h-3.5 w-3.5 stroke-[1.5]" />
                <span className="tabular-price">{selectionCount}</span>
              </button>
            )}

            <button
              type="button"
              onClick={onOpenReservation}
              className={`hidden sm:inline-flex items-center justify-center rounded-full px-5 py-2.5 text-[12px] font-medium tracking-[0.12em] uppercase transition-all duration-300 cursor-pointer ${
                scrolled
                  ? 'bg-[#131A16] text-[#F4EFE6] hover:bg-[#9A7B4F]'
                  : 'bg-[#F4EFE6] text-[#131A16] hover:bg-[#C4A476] hover:text-[#0E1310]'
              }`}
            >
              Rezervasiya
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className={`inline-flex h-10 w-10 items-center justify-center rounded-full border lg:hidden cursor-pointer ${
                scrolled
                  ? 'border-[#1C1B18]/20 text-[#1C1B18]'
                  : 'border-[#F4EFE6]/30 text-[#F4EFE6]'
              }`}
              aria-label="Menyunu aç"
            >
              <Menu className="h-4 w-4 stroke-[1.5]" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Navigation */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex flex-col justify-between bg-[#131A16] px-6 py-6 text-[#F4EFE6] lg:hidden">
          <div className="flex items-center justify-between">
            <TalaMonogram light />
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#F4EFE6]/20 text-[#F4EFE6] cursor-pointer"
              aria-label="Bağla"
            >
              <X className="h-4 w-4 stroke-[1.5]" />
            </button>
          </div>

          <nav className="flex flex-col gap-6 py-10">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="font-display text-3xl font-light tracking-tight text-[#F4EFE6] transition-colors hover:text-[#C4A476]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="space-y-4 border-t border-[#F4EFE6]/15 pt-6">
            <a
              href="tel:+994998624757"
              className="flex items-center gap-2.5 text-sm text-[#F4EFE6]/80 tabular-price"
            >
              <Phone className="h-4 w-4 stroke-[1.5] text-[#C4A476]" />
              +994 99 862 47 57
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenReservation();
              }}
              className="w-full rounded-full bg-[#F4EFE6] py-3.5 text-xs font-semibold tracking-[0.16em] uppercase text-[#131A16] cursor-pointer"
            >
              Masa və ya Otaq Rezerv Et
            </button>
          </div>
        </div>
      )}
    </>
  );
}
