import { FormEvent, useEffect, useState } from 'react';
import { Calendar, CheckCircle2, Clock, Phone, Users, X } from 'lucide-react';
import { HOTEL_ROOMS } from '../data/rooms';

interface ReservationDrawerProps {
  open: boolean;
  onClose: () => void;
  initialMode?: 'table' | 'room';
  preselectedRoom?: string;
  selectionSummary?: string;
}

export function ReservationDrawer({
  open,
  onClose,
  initialMode = 'table',
  preselectedRoom,
  selectionSummary,
}: ReservationDrawerProps) {
  const [mode, setMode] = useState<'table' | 'room'>(initialMode);
  const [guestName, setGuestName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('19:30');
  const [guests, setGuests] = useState('2');
  const [roomChoice, setRoomChoice] = useState(HOTEL_ROOMS[0].name);
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (open) {
      setSubmitted(false);
      setMode(initialMode);
      if (preselectedRoom) setRoomChoice(preselectedRoom);
      if (selectionSummary) setNotes(selectionSummary);
    }
  }, [open, initialMode, preselectedRoom, selectionSummary]);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-[#0E1310]/60 backdrop-blur-xs">
      <div
        className="relative flex h-full w-full max-w-lg flex-col overflow-y-auto bg-[#FAF7F2] px-6 py-7 text-[#1C1B18] shadow-2xl sm:px-9"
        role="dialog"
        aria-modal="true"
        aria-label="Rezervasiya formu"
      >
        <div className="flex items-center justify-between border-b border-[#1C1B18]/12 pb-5">
          <div>
            <h2 className="font-display text-2xl font-normal text-[#1C1B18]">Rezervasiya</h2>
            <p className="mt-0.5 text-[12.5px] text-[#5A564D]">
              TALA Rooms Hotel &amp; Restaurant
            </p>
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

        {submitted ? (
          <div className="my-auto py-12 text-center">
            <CheckCircle2 className="mx-auto h-12 w-12 stroke-[1.25] text-[#9A7B4F]" />
            <h3 className="mt-5 font-display text-3xl font-light text-[#1C1B18]">
              Sorğunuz qeydə alındı
            </h3>
            <p className="mx-auto mt-3 max-w-sm text-[14px] leading-relaxed text-[#5A564D]">
              Təşəkkür edirik, <span className="font-medium text-[#1C1B18]">{guestName || 'Əziz qonaq'}</span>.
              Qonaqpərvərlik komandamız qısa zamanda sizinlə əlaqə saxlayacaq.
            </p>
            <div className="mt-6 rounded-xl border border-[#1C1B18]/10 bg-[#F4EFE6] p-4 text-left text-[13px] text-[#5A564D]">
              <div className="flex justify-between py-1">
                <span>Növ:</span>
                <span className="font-medium text-[#1C1B18]">
                  {mode === 'table' ? 'Restoran Masası' : roomChoice}
                </span>
              </div>
              <div className="flex justify-between py-1">
                <span>Qonaq sayı:</span>
                <span className="font-medium text-[#1C1B18]">{guests} nəfər</span>
              </div>
              {date && (
                <div className="flex justify-between py-1">
                  <span>Tarix:</span>
                  <span className="font-medium text-[#1C1B18] tabular-price">
                    {date} {mode === 'table' ? `· ${time}` : ''}
                  </span>
                </div>
              )}
            </div>
            <button
              type="button"
              onClick={onClose}
              className="mt-8 rounded-full bg-[#131A16] px-8 py-3 text-xs font-semibold tracking-[0.14em] uppercase text-[#F4EFE6] cursor-pointer"
            >
              Bağla
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 flex flex-1 flex-col gap-5">
            <div className="grid grid-cols-2 gap-2 rounded-full border border-[#1C1B18]/12 bg-[#F4EFE6] p-1">
              <button
                type="button"
                onClick={() => setMode('table')}
                className={`rounded-full py-2 text-[12px] font-semibold tracking-[0.08em] uppercase transition-colors cursor-pointer ${
                  mode === 'table' ? 'bg-[#131A16] text-[#F4EFE6]' : 'text-[#5A564D]'
                }`}
              >
                Restoran Masası
              </button>
              <button
                type="button"
                onClick={() => setMode('room')}
                className={`rounded-full py-2 text-[12px] font-semibold tracking-[0.08em] uppercase transition-colors cursor-pointer ${
                  mode === 'room' ? 'bg-[#131A16] text-[#F4EFE6]' : 'text-[#5A564D]'
                }`}
              >
                Otel Otağı
              </button>
            </div>

            {mode === 'room' && (
              <div>
                <label className="block text-[12px] font-medium text-[#5A564D]">Otaq seçimi</label>
                <select
                  value={roomChoice}
                  onChange={(e) => setRoomChoice(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[#1C1B18]/15 bg-[#F4EFE6] px-4 py-3 text-[14px] text-[#1C1B18] focus:border-[#9A7B4F] focus:outline-none"
                >
                  {HOTEL_ROOMS.map((room) => (
                    <option key={room.id} value={room.name}>
                      {room.name} — {room.pricePerNight}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="flex items-center gap-1.5 text-[12px] font-medium text-[#5A564D]">
                  <Calendar className="h-3.5 w-3.5 stroke-[1.5]" />
                  Tarix
                </label>
                <input
                  type="date"
                  required
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[#1C1B18]/15 bg-[#F4EFE6] px-3.5 py-2.5 text-[13.5px] text-[#1C1B18] focus:border-[#9A7B4F] focus:outline-none"
                />
              </div>

              {mode === 'table' ? (
                <div>
                  <label className="flex items-center gap-1.5 text-[12px] font-medium text-[#5A564D]">
                    <Clock className="h-3.5 w-3.5 stroke-[1.5]" />
                    Saat
                  </label>
                  <select
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#1C1B18]/15 bg-[#F4EFE6] px-3.5 py-2.5 text-[13.5px] text-[#1C1B18] focus:border-[#9A7B4F] focus:outline-none"
                  >
                    {['10:00', '12:00', '14:00', '17:00', '18:30', '19:30', '20:30', '21:30'].map(
                      (t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ),
                    )}
                  </select>
                </div>
              ) : (
                <div>
                  <label className="flex items-center gap-1.5 text-[12px] font-medium text-[#5A564D]">
                    <Users className="h-3.5 w-3.5 stroke-[1.5]" />
                    Qonaq sayı
                  </label>
                  <select
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#1C1B18]/15 bg-[#F4EFE6] px-3.5 py-2.5 text-[13.5px] text-[#1C1B18] focus:border-[#9A7B4F] focus:outline-none"
                  >
                    {['1', '2', '3', '4'].map((g) => (
                      <option key={g} value={g}>
                        {g} nəfər
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>

            {mode === 'table' && (
              <div>
                <label className="flex items-center gap-1.5 text-[12px] font-medium text-[#5A564D]">
                  <Users className="h-3.5 w-3.5 stroke-[1.5]" />
                  Qonaq sayı
                </label>
                <select
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[#1C1B18]/15 bg-[#F4EFE6] px-3.5 py-2.5 text-[13.5px] text-[#1C1B18] focus:border-[#9A7B4F] focus:outline-none"
                >
                  {['2', '4', '6', '8', '10+'].map((g) => (
                    <option key={g} value={g}>
                      {g} nəfər
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div>
              <label className="block text-[12px] font-medium text-[#5A564D]">Ad və Soyad</label>
              <input
                type="text"
                required
                placeholder="Məsələn: Kamran Əliyev"
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-[#1C1B18]/15 bg-[#F4EFE6] px-4 py-2.5 text-[14px] text-[#1C1B18] placeholder:text-[#5A564D]/60 focus:border-[#9A7B4F] focus:outline-none"
              />
            </div>

            <div>
              <label className="flex items-center gap-1.5 text-[12px] font-medium text-[#5A564D]">
                <Phone className="h-3.5 w-3.5 stroke-[1.5]" />
                Telefon nömrəsi
              </label>
              <input
                type="tel"
                required
                placeholder="+994 50 000 00 00"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-[#1C1B18]/15 bg-[#F4EFE6] px-4 py-2.5 text-[14px] text-[#1C1B18] placeholder:text-[#5A564D]/60 focus:border-[#9A7B4F] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[12px] font-medium text-[#5A564D]">
                Əlavə qeyd (istəyə bağlı)
              </label>
              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Təndir sifarişi, terras masa və ya xüsusi istək..."
                className="mt-1.5 w-full rounded-xl border border-[#1C1B18]/15 bg-[#F4EFE6] px-4 py-2.5 text-[13.5px] text-[#1C1B18] placeholder:text-[#5A564D]/60 focus:border-[#9A7B4F] focus:outline-none"
              />
            </div>

            <div className="mt-auto pt-4">
              <button
                type="submit"
                className="w-full rounded-full bg-[#131A16] py-3.5 text-[12px] font-semibold tracking-[0.14em] uppercase text-[#F4EFE6] transition-colors hover:bg-[#9A7B4F] cursor-pointer"
              >
                Rezervasiyanı Təsdiqlə
              </button>
              <p className="mt-3 text-center text-[12px] text-[#5A564D]">
                Birbaşa əlaqə üçün:{' '}
                <a href="tel:+994998624757" className="font-medium text-[#1C1B18] underline">
                  099 862 47 57
                </a>
              </p>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
