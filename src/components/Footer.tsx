import { MapPin, Phone } from 'lucide-react';
import { TalaMonogram } from './TalaMonogram';

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

interface FooterProps {
  onOpenReservation: () => void;
}

export function Footer({ onOpenReservation }: FooterProps) {
  return (
    <footer id="elaqe" className="border-t border-[#F4EFE6]/10 bg-[#0E1310] text-[#F4EFE6]">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <TalaMonogram light />
            <p className="mt-6 max-w-sm text-[14px] leading-relaxed text-[#F4EFE6]/65">
              Dadlı yeməklər, xoş anlar üçün. Qafqaz təbiətinin qoynunda memarlıq rahatlığı,
              ənənəvi təndir mətbəxi və unudulmaz qonaqpərvərlik.
            </p>
            <button
              type="button"
              onClick={onOpenReservation}
              className="mt-7 rounded-full border border-[#F4EFE6]/30 px-6 py-2.5 text-[11.5px] font-semibold tracking-[0.14em] uppercase text-[#F4EFE6] transition-colors hover:border-[#C4A476] hover:text-[#C4A476] cursor-pointer"
            >
              Rezervasiya Et
            </button>
          </div>

          <div className="grid gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h3 className="text-[12px] font-semibold tracking-[0.16em] uppercase text-[#C4A476]">
                Bölmələr
              </h3>
              <ul className="mt-4 space-y-2.5 text-[13.5px] text-[#F4EFE6]/72">
                <li>
                  <a href="#felsefe" className="hover:text-[#F4EFE6]">
                    Məkan
                  </a>
                </li>
                <li>
                  <a href="#otaqlar" className="hover:text-[#F4EFE6]">
                    Otaqlar &amp; Suitlər
                  </a>
                </li>
                <li>
                  <a href="#menyu" className="hover:text-[#F4EFE6]">
                    Restoran Menyusu
                  </a>
                </li>
                <li>
                  <a href="#axsam" className="hover:text-[#F4EFE6]">
                    Təndir &amp; Lounge
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[12px] font-semibold tracking-[0.16em] uppercase text-[#C4A476]">
                İş Saatları
              </h3>
              <ul className="mt-4 space-y-2.5 text-[13.5px] text-[#F4EFE6]/72 tabular-price">
                <li>Səhər yeməyi: 08:00 — 12:00</li>
                <li>Əsas restoran: 12:00 — 01:00</li>
                <li>Lounge &amp; Qəlyan: 14:00 — 02:00</li>
                <li>Otel qəbulu: 24/7</li>
              </ul>
            </div>

            <div>
              <h3 className="text-[12px] font-semibold tracking-[0.16em] uppercase text-[#C4A476]">
                Əlaqə
              </h3>
              <ul className="mt-4 space-y-3 text-[13.5px] text-[#F4EFE6]/75">
                <li>
                  <a
                    href="tel:+994998624757"
                    className="inline-flex items-center gap-2 hover:text-[#C4A476] tabular-price"
                  >
                    <Phone className="h-4 w-4 stroke-[1.5] text-[#C4A476]" />
                    099 862 47 57
                  </a>
                </li>
                <li>
                  <a
                    href="https://instagram.com/talarooms_restaurant"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 hover:text-[#C4A476]"
                  >
                    <InstagramIcon className="h-4 w-4 text-[#C4A476]" />
                    @talarooms_restaurant
                  </a>
                </li>
                <li className="inline-flex items-start gap-2 text-[#F4EFE6]/65">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 stroke-[1.5] text-[#C4A476]" />
                  <span>Tala, Zaqatala, Azərbaycan</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-[#F4EFE6]/10 pt-7 text-[12px] text-[#F4EFE6]/45 sm:flex-row">
          <p>© {new Date().getFullYear()} TALA Rooms Hotel &amp; Restaurant. Bütün hüquqlar qorunur.</p>
          <p>Keyfiyyət və ləzzət siz üçün.</p>
        </div>
      </div>
    </footer>
  );
}
