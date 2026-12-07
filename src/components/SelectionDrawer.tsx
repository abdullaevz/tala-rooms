import { Minus, Plus, Trash2, X } from 'lucide-react';
import { MenuItem } from '../data/menu';

export interface SelectedEntry {
  item: MenuItem;
  quantity: number;
}

interface SelectionDrawerProps {
  open: boolean;
  onClose: () => void;
  entries: SelectedEntry[];
  onIncrement: (item: MenuItem) => void;
  onDecrement: (itemId: string) => void;
  onClear: () => void;
  onProceedToReserve: () => void;
}

export function SelectionDrawer({
  open,
  onClose,
  entries,
  onIncrement,
  onDecrement,
  onClear,
  onProceedToReserve,
}: SelectionDrawerProps) {
  if (!open) return null;

  const total = entries.reduce(
    (sum, entry) => sum + (entry.item.numericPrice ?? 0) * entry.quantity,
    0,
  );

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-[#0E1310]/60 backdrop-blur-xs">
      <div
        className="flex h-full w-full max-w-md flex-col bg-[#FAF7F2] px-6 py-7 text-[#1C1B18] shadow-2xl"
        role="dialog"
        aria-modal="true"
        aria-label="Sifariş planı"
      >
        <div className="flex items-center justify-between border-b border-[#1C1B18]/12 pb-5">
          <div>
            <h2 className="font-display text-2xl font-normal">Sifariş Planı</h2>
            <p className="mt-0.5 text-[12.5px] text-[#5A564D]">Masa üçün təxmini hesablama</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#1C1B18]/15 text-[#1C1B18] hover:border-[#9A7B4F] cursor-pointer"
            aria-label="Bağla"
          >
            <X className="h-4 w-4 stroke-[1.5]" />
          </button>
        </div>

        {entries.length === 0 ? (
          <div className="my-auto py-12 text-center">
            <p className="font-display text-xl text-[#1C1B18]">Seçim siyahısı boşdur</p>
            <p className="mt-2 text-[13.5px] text-[#5A564D]">
              Menyudan istədiyiniz yemək və içkilərin yanındakı + düyməsinə toxunun.
            </p>
          </div>
        ) : (
          <>
            <div className="mt-5 flex-1 divide-y divide-[#1C1B18]/10 overflow-y-auto pr-1">
              {entries.map(({ item, quantity }) => (
                <div key={item.id} className="flex items-center justify-between gap-4 py-4">
                  <div className="min-w-0">
                    <p className="truncate text-[14px] font-medium text-[#1C1B18]">{item.name}</p>
                    <p className="mt-0.5 text-[12.5px] text-[#5A564D] tabular-price">
                      {item.price} ₼
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onDecrement(item.id)}
                      className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#1C1B18]/15 text-[#1C1B18] hover:border-[#9A7B4F] cursor-pointer"
                      aria-label="Azalt"
                    >
                      <Minus className="h-3 w-3" />
                    </button>
                    <span className="w-5 text-center text-[13px] font-semibold tabular-price">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => onIncrement(item)}
                      className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#1C1B18]/15 text-[#1C1B18] hover:border-[#9A7B4F] cursor-pointer"
                      aria-label="Artır"
                    >
                      <Plus className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 border-t border-[#1C1B18]/15 pt-5">
              <div className="flex items-baseline justify-between">
                <span className="text-[13.5px] text-[#5A564D]">Təxmini cəm</span>
                <span className="font-display text-2xl text-[#1C1B18] tabular-price">
                  {total.toFixed(2)} ₼
                </span>
              </div>

              <button
                type="button"
                onClick={onProceedToReserve}
                className="mt-5 w-full rounded-full bg-[#131A16] py-3.5 text-[12px] font-semibold tracking-[0.14em] uppercase text-[#F4EFE6] transition-colors hover:bg-[#9A7B4F] cursor-pointer"
              >
                Bu Seçimlə Masa Rezerv Et
              </button>

              <button
                type="button"
                onClick={onClear}
                className="mt-3 inline-flex w-full items-center justify-center gap-1.5 py-2 text-[12px] text-[#5A564D] hover:text-[#1C1B18] cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5 stroke-[1.5]" />
                Siyahını təmizlə
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
