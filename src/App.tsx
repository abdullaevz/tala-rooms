import { useMemo, useState } from 'react';
import { ShoppingBag } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ExperienceSection } from './components/ExperienceSection';
import { RoomsSection } from './components/RoomsSection';
import { MenuSection } from './components/MenuSection';
import { EveningBand } from './components/EveningBand';
import { Footer } from './components/Footer';
import { ReservationDrawer } from './components/ReservationDrawer';
import { SelectedEntry, SelectionDrawer } from './components/SelectionDrawer';
import { MenuItem } from './data/menu';

export default function App() {
  const [reservationOpen, setReservationOpen] = useState(false);
  const [reservationMode, setReservationMode] = useState<'table' | 'room'>('table');
  const [preselectedRoom, setPreselectedRoom] = useState<string | undefined>(undefined);
  const [selectionSummary, setSelectionSummary] = useState<string | undefined>(undefined);

  const [selectionOpen, setSelectionOpen] = useState(false);
  const [selectionMap, setSelectionMap] = useState<Record<string, SelectedEntry>>({});

  const selectedEntries = useMemo(() => Object.values(selectionMap), [selectionMap]);
  const selectionCount = useMemo(
    () => selectedEntries.reduce((sum, e) => sum + e.quantity, 0),
    [selectedEntries],
  );
  const selectedIds = useMemo(() => {
    const out: Record<string, number> = {};
    for (const entry of selectedEntries) {
      out[entry.item.id] = entry.quantity;
    }
    return out;
  }, [selectedEntries]);

  const handleAddItem = (item: MenuItem) => {
    setSelectionMap((prev) => {
      const existing = prev[item.id];
      return {
        ...prev,
        [item.id]: { item, quantity: existing ? existing.quantity + 1 : 1 },
      };
    });
  };

  const handleDecrementItem = (itemId: string) => {
    setSelectionMap((prev) => {
      const existing = prev[itemId];
      if (!existing) return prev;
      if (existing.quantity <= 1) {
        const next = { ...prev };
        delete next[itemId];
        return next;
      }
      return {
        ...prev,
        [itemId]: { ...existing, quantity: existing.quantity - 1 },
      };
    });
  };

  const openTableReservation = (summary?: string) => {
    setReservationMode('table');
    setPreselectedRoom(undefined);
    setSelectionSummary(summary);
    setReservationOpen(true);
  };

  const openRoomReservation = (roomName: string) => {
    setReservationMode('room');
    setPreselectedRoom(roomName);
    setSelectionSummary(undefined);
    setReservationOpen(true);
  };

  const handleProceedFromSelection = () => {
    const lines = selectedEntries.map((e) => `${e.item.name} × ${e.quantity}`).join(', ');
    setSelectionOpen(false);
    openTableReservation(`Seçilən təamlar: ${lines}`);
  };

  return (
    <div className="min-h-screen bg-[#F4EFE6] text-[#1C1B18]">
      <Navbar
        onOpenReservation={() => openTableReservation()}
        onOpenSelection={() => setSelectionOpen(true)}
        selectionCount={selectionCount}
      />

      <main>
        <Hero onOpenReservation={() => openTableReservation()} />
        <ExperienceSection />
        <RoomsSection onReserveRoom={openRoomReservation} />
        <MenuSection selectedIds={selectedIds} onAddItem={handleAddItem} />
        <EveningBand onOpenReservation={() => openTableReservation()} />
      </main>

      <Footer onOpenReservation={() => openTableReservation()} />

      {/* Floating Selection Bar on Mobile / Desktop when items are selected */}
      {selectionCount > 0 && !selectionOpen && !reservationOpen && (
        <div className="fixed bottom-6 right-6 z-30">
          <button
            type="button"
            onClick={() => setSelectionOpen(true)}
            className="inline-flex items-center gap-3 rounded-full bg-[#131A16] px-5 py-3.5 text-[12.5px] font-medium text-[#F4EFE6] shadow-xl transition-transform hover:scale-[1.02] hover:bg-[#9A7B4F] cursor-pointer"
          >
            <ShoppingBag className="h-4 w-4 stroke-[1.5]" />
            <span>Sifariş Planı ({selectionCount})</span>
          </button>
        </div>
      )}

      <ReservationDrawer
        open={reservationOpen}
        onClose={() => setReservationOpen(false)}
        initialMode={reservationMode}
        preselectedRoom={preselectedRoom}
        selectionSummary={selectionSummary}
      />

      <SelectionDrawer
        open={selectionOpen}
        onClose={() => setSelectionOpen(false)}
        entries={selectedEntries}
        onIncrement={handleAddItem}
        onDecrement={handleDecrementItem}
        onClear={() => setSelectionMap({})}
        onProceedToReserve={handleProceedFromSelection}
      />
    </div>
  );
}
