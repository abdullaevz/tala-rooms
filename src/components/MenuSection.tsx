import { useMemo, useState } from 'react';
import { Check, Plus, Search, Sparkles, X } from 'lucide-react';
import { MENU_CATEGORIES, MenuItem } from '../data/menu';

interface MenuSectionProps {
  selectedIds: Record<string, number>;
  onAddItem: (item: MenuItem) => void;
}

export function MenuSection({ selectedIds, onAddItem }: MenuSectionProps) {
  const [section, setSection] = useState<'kitchen' | 'bar'>('kitchen');
  const [activeCategoryId, setActiveCategoryId] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [onlySignature, setOnlySignature] = useState(false);

  const sectionCategories = useMemo(
    () => MENU_CATEGORIES.filter((cat) => cat.section === section),
    [section],
  );

  const visibleCategories = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return sectionCategories
      .filter((cat) => (activeCategoryId === 'all' ? true : cat.id === activeCategoryId))
      .map((cat) => ({
        ...cat,
        items: cat.items.filter((item) => {
          if (onlySignature && !item.signature) return false;
          if (!query) return true;
          return (
            item.name.toLowerCase().includes(query) ||
            (item.note && item.note.toLowerCase().includes(query)) ||
            cat.title.toLowerCase().includes(query)
          );
        }),
      }))
      .filter((cat) => cat.items.length > 0);
  }, [sectionCategories, activeCategoryId, searchQuery, onlySignature]);

  const handleSectionChange = (next: 'kitchen' | 'bar') => {
    setSection(next);
    setActiveCategoryId('all');
  };

  return (
    <section id="menyu" className="bg-[#F4EFE6] py-24 lg:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Top Compendium Header */}
        <div className="flex flex-col justify-between gap-8 border-b border-[#1C1B18]/15 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <h2 className="font-display text-[clamp(2.4rem,4.5vw,4rem)] font-light leading-[1.04] tracking-[-0.025em] text-[#1C1B18]">
              Restoran &amp; Bar <span className="italic text-[#9A7B4F]">Menyusu</span>
            </h2>
            <p className="mt-4 text-[14.5px] leading-relaxed text-[#5A564D]">
              Bütün qiymətlər AZN (₼) ilə göstərilmişdir. İstədiyiniz təamları seçərək masa
              planınızı əvvəlcədən tərtib edə bilərsiniz.
            </p>
          </div>

          {/* Primary Kitchen / Bar Toggle */}
          <div
            className="inline-flex self-start rounded-full border border-[#1C1B18]/15 bg-[#FAF7F2] p-1.5 lg:self-auto"
            role="tablist"
            aria-label="Menyu bölmələri"
          >
            <button
              type="button"
              role="tab"
              aria-selected={section === 'kitchen'}
              onClick={() => handleSectionChange('kitchen')}
              className={`rounded-full px-6 py-2.5 text-[12.5px] font-semibold tracking-[0.1em] uppercase transition-all duration-300 cursor-pointer ${
                section === 'kitchen'
                  ? 'bg-[#131A16] text-[#F4EFE6]'
                  : 'text-[#5A564D] hover:text-[#1C1B18]'
              }`}
            >
              Mətbəx
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={section === 'bar'}
              onClick={() => handleSectionChange('bar')}
              className={`rounded-full px-6 py-2.5 text-[12.5px] font-semibold tracking-[0.1em] uppercase transition-all duration-300 cursor-pointer ${
                section === 'bar'
                  ? 'bg-[#131A16] text-[#F4EFE6]'
                  : 'text-[#5A564D] hover:text-[#1C1B18]'
              }`}
            >
              Bar &amp; İçkilər
            </button>
          </div>
        </div>

        {/* Search + Signature Filter + Category Rail */}
        <div className="mt-8 flex flex-col gap-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative w-full sm:max-w-sm">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 stroke-[1.5] text-[#5A564D]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Yemək, kabab və ya içki axtar..."
                className="w-full rounded-full border border-[#1C1B18]/15 bg-[#FAF7F2] py-2.5 pl-11 pr-10 text-[13.5px] text-[#1C1B18] placeholder:text-[#5A564D]/70 focus:border-[#9A7B4F] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#5A564D] hover:text-[#1C1B18] cursor-pointer"
                  aria-label="Axtarışı təmizlə"
                >
                  <X className="h-4 w-4 stroke-[1.5]" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => setOnlySignature((prev) => !prev)}
              className={`inline-flex items-center gap-2 self-start rounded-full border px-4 py-2.5 text-[12.5px] font-medium transition-colors sm:self-auto cursor-pointer ${
                onlySignature
                  ? 'border-[#9A7B4F] bg-[#9A7B4F] text-[#FAF7F2]'
                  : 'border-[#1C1B18]/15 bg-[#FAF7F2] text-[#1C1B18] hover:border-[#9A7B4F]'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5 stroke-[1.5]" />
              Şefin Seçimi
            </button>
          </div>

          {/* Horizontal Category Rail */}
          <div className="no-scrollbar -mx-6 flex gap-2 overflow-x-auto px-6 pb-2 lg:mx-0 lg:flex-wrap lg:px-0">
            <button
              type="button"
              onClick={() => setActiveCategoryId('all')}
              className={`shrink-0 rounded-full px-4 py-2 text-[12.5px] font-medium transition-colors cursor-pointer ${
                activeCategoryId === 'all'
                  ? 'bg-[#1C1B18] text-[#F4EFE6]'
                  : 'border border-[#1C1B18]/12 bg-transparent text-[#5A564D] hover:border-[#9A7B4F] hover:text-[#1C1B18]'
              }`}
            >
              Hamısı
            </button>
            {sectionCategories.map((cat) => {
              const active = activeCategoryId === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategoryId(cat.id)}
                  className={`shrink-0 rounded-full px-4 py-2 text-[12.5px] font-medium transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#1C1B18] text-[#F4EFE6]'
                      : 'border border-[#1C1B18]/12 bg-transparent text-[#5A564D] hover:border-[#9A7B4F] hover:text-[#1C1B18]'
                  }`}
                >
                  {cat.title}
                </button>
              );
            })}
          </div>
        </div>

        {/* Menu Compendium Body */}
        {visibleCategories.length === 0 ? (
          <div className="mt-16 rounded-2xl border border-[#1C1B18]/12 bg-[#FAF7F2] px-6 py-16 text-center">
            <p className="font-display text-2xl text-[#1C1B18]">Uyğun pozisiya tapılmadı</p>
            <p className="mt-2 text-sm text-[#5A564D]">
              Axtarış sözünü dəyişin və ya filtri sıfırlayın.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setOnlySignature(false);
                setActiveCategoryId('all');
              }}
              className="mt-6 rounded-full bg-[#131A16] px-6 py-2.5 text-xs font-semibold tracking-[0.12em] uppercase text-[#F4EFE6] cursor-pointer"
            >
              Filtrləri sıfırla
            </button>
          </div>
        ) : (
          <div className="mt-14 space-y-16">
            {visibleCategories.map((category) => (
              <div
                key={category.id}
                className="rounded-2xl border border-[#1C1B18]/10 bg-[#FAF7F2] px-6 py-8 sm:px-10 sm:py-11"
              >
                <div className="flex flex-col justify-between gap-2 border-b border-[#1C1B18]/12 pb-6 sm:flex-row sm:items-baseline">
                  <div>
                    <h3 className="font-display text-2xl font-normal tracking-[-0.015em] text-[#1C1B18] sm:text-3xl">
                      {category.title}
                    </h3>
                    <p className="mt-1.5 text-[13.5px] text-[#5A564D]">{category.subtitle}</p>
                  </div>
                  <span className="text-[12px] font-medium text-[#9A7B4F] tabular-price">
                    {category.items.length} çeşid
                  </span>
                </div>

                <div className="mt-7 grid gap-x-14 gap-y-4 md:grid-cols-2">
                  {category.items.map((item) => {
                    const qty = selectedIds[item.id] ?? 0;
                    const canAdd = typeof item.numericPrice === 'number';

                    return (
                      <div
                        key={item.id}
                        className="group flex items-baseline justify-between gap-3 py-1.5"
                      >
                        <div className="min-w-0 shrink">
                          <div className="flex items-center gap-2">
                            <span className="text-[14.5px] font-medium text-[#1C1B18] transition-colors group-hover:text-[#9A7B4F]">
                              {item.name}
                            </span>
                            {item.signature && (
                              <span className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-[#9A7B4F]" title="Şefin seçimi" />
                            )}
                          </div>
                          {item.note && (
                            <span className="block text-[12px] text-[#5A564D]">{item.note}</span>
                          )}
                        </div>

                        <div className="menu-leader mx-1 hidden h-3 flex-1 sm:block" aria-hidden="true" />

                        <div className="flex shrink-0 items-center gap-3">
                          <span className="text-[14px] font-semibold text-[#1C1B18] tabular-price">
                            {item.price === 'Sorğu ilə' ? item.price : `${item.price} ₼`}
                          </span>

                          {canAdd && (
                            <button
                              type="button"
                              onClick={() => onAddItem(item)}
                              title="Sifariş planına əlavə et"
                              aria-label={`${item.name} əlavə et`}
                              className={`inline-flex h-7 w-7 items-center justify-center rounded-full border transition-all duration-200 cursor-pointer ${
                                qty > 0
                                  ? 'border-[#131A16] bg-[#131A16] text-[#F4EFE6]'
                                  : 'border-[#1C1B18]/18 text-[#5A564D] hover:border-[#9A7B4F] hover:text-[#9A7B4F]'
                              }`}
                            >
                              {qty > 0 ? (
                                <span className="text-[11px] font-semibold tabular-price">{qty}</span>
                              ) : (
                                <Plus className="h-3.5 w-3.5 stroke-[1.75]" />
                              )}
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Footnote about signature dot */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 text-[12.5px] text-[#5A564D]">
          <div className="flex items-center gap-2">
            <span className="inline-block h-2 w-2 rounded-full bg-[#9A7B4F]" />
            <span>Şefin tövsiyə etdiyi seçmə təamlar</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Check className="h-3.5 w-3.5 text-[#9A7B4F]" />
            <span>Sifariş planı sadəcə öncədən hesablama və preview üçündür</span>
          </div>
        </div>
      </div>
    </section>
  );
}
