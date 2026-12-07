import { ArrowUpRight } from 'lucide-react';

interface EveningBandProps {
  onOpenReservation: () => void;
}

const EVENING_SIGNATURES = [
  {
    name: 'Təndirdə Quzu Səbəti',
    detail: '2.5 kq — odun təndirində ağır bişirilmiş, ziyafət süfrələri üçün',
    price: '95.00 ₼',
  },
  {
    name: 'Zaqatala Kababı & Pendirli Döymə Lülə',
    detail: 'Palıd kömüründə, təzə sumaxlı soğan və manqal tərəvəzləri ilə',
    price: '14.00 ₼',
  },
  {
    name: 'Samovar Çay Dəstgahı',
    detail: 'Mis samovar, dağ otları, mövsüm mürəbbələri və ləbləbi',
    price: '30.00 ₼',
  },
  {
    name: 'Meysəri & Hillside Şərab Kolleksiyası',
    detail: 'Azərbaycan üzümlüklərindən seçilmiş qırmızı və ağ şərablar',
    price: '35.00 — 45.00 ₼',
  },
  {
    name: 'Meyvə Kasasında Qəlyan Lounge',
    detail: 'Qreypfrut, ananas və qarpız kasalarında xüsusi qarışıqlar',
    price: '25.00 — 45.00 ₼',
  },
];

export function EveningBand({ onOpenReservation }: EveningBandProps) {
  return (
    <section id="axsam" className="bg-[#131A16] py-24 text-[#F4EFE6] lg:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <h2 className="font-display text-[clamp(2.2rem,4.2vw,3.6rem)] font-light leading-[1.06] tracking-[-0.02em] text-[#F4EFE6]">
              Axşam odun təndiri,
              <br />
              <span className="italic text-[#C4A476]">şərab və sakit lounge.</span>
            </h2>

            <p className="mt-6 max-w-lg text-[14.5px] leading-[1.8] text-[#F4EFE6]/72">
              Günəş Qafqaz zirvələrinin arxasına çəkildikdə TALA-da fərqli bir atmosfer başlayır.
              Öncədən sifariş edilən təndir ziyafətləri, axşam samovarı və şam işığında şərab
              söhbətləri üçün masanızı indi ayırın.
            </p>

            <div className="mt-10 divide-y divide-[#F4EFE6]/12 border-y border-[#F4EFE6]/12">
              {EVENING_SIGNATURES.map((item) => (
                <div
                  key={item.name}
                  className="flex flex-col justify-between gap-1.5 py-4 sm:flex-row sm:items-baseline"
                >
                  <div>
                    <h3 className="text-[14.5px] font-medium text-[#F4EFE6]">{item.name}</h3>
                    <p className="mt-0.5 text-[12.5px] text-[#F4EFE6]/55">{item.detail}</p>
                  </div>
                  <span className="shrink-0 text-[14px] font-medium text-[#C4A476] tabular-price">
                    {item.price}
                  </span>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={onOpenReservation}
              className="mt-9 inline-flex items-center gap-2.5 rounded-full bg-[#F4EFE6] px-7 py-3.5 text-[12px] font-semibold tracking-[0.14em] uppercase text-[#131A16] transition-colors duration-300 hover:bg-[#C4A476] hover:text-[#0E1310] cursor-pointer"
            >
              Axşam Masası Ayır
              <ArrowUpRight className="h-4 w-4 stroke-[1.75]" />
            </button>
          </div>

          <div className="lg:col-span-6">
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="overflow-hidden rounded-2xl bg-[#1D2721] sm:col-span-2">
                <img
                  src="/images/hero-estate.jpg"
                  alt="TALA axşam işıqlandırması"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
              <div className="overflow-hidden rounded-2xl bg-[#1D2721]">
                <img
                  src="/images/dining-hall.jpg"
                  alt="Axşam süfrəsi"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              <div className="overflow-hidden rounded-2xl bg-[#1D2721]">
                <img
                  src="/images/suite-interior.jpg"
                  alt="Otel gecələmə"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
