import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, Maximize2, Mountain, Users } from 'lucide-react';
import { HOTEL_ROOMS, HotelRoom } from '../data/rooms';

interface RoomsSectionProps {
  onReserveRoom: (roomName: string) => void;
}

export function RoomsSection({ onReserveRoom }: RoomsSectionProps) {
  const [activeRoom, setActiveRoom] = useState<HotelRoom>(HOTEL_ROOMS[0]);

  return (
    <section id="otaqlar" className="border-t border-[#1C1B18]/10 bg-[#FAF7F2] py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h2 className="font-display text-[clamp(2.2rem,4vw,3.5rem)] font-light leading-[1.06] tracking-[-0.02em] text-[#1C1B18]">
              Sakitlik üçün yaradılmış
              <br />
              <span className="italic text-[#9A7B4F]">otaqlar və suitlər.</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Otaq kateqoriyaları">
            {HOTEL_ROOMS.map((room) => {
              const isSelected = room.id === activeRoom.id;
              return (
                <button
                  key={room.id}
                  role="tab"
                  aria-selected={isSelected}
                  type="button"
                  onClick={() => setActiveRoom(room)}
                  className={`rounded-full px-5 py-2.5 text-[12.5px] font-medium transition-all duration-300 cursor-pointer ${
                    isSelected
                      ? 'bg-[#131A16] text-[#F4EFE6]'
                      : 'border border-[#1C1B18]/15 bg-transparent text-[#5A564D] hover:border-[#9A7B4F] hover:text-[#1C1B18]'
                  }`}
                >
                  {room.name}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-2xl bg-[#EAE2D3]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeRoom.id}
                  src={activeRoom.image}
                  alt={activeRoom.name}
                  initial={{ opacity: 0.25, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.25 }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  className="aspect-[4/3] w-full object-cover"
                />
              </AnimatePresence>
            </div>
          </div>

          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeRoom.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35 }}
              >
                <div className="flex items-baseline justify-between gap-4 border-b border-[#1C1B18]/12 pb-5">
                  <h3 className="font-display text-3xl font-normal text-[#1C1B18]">
                    {activeRoom.name}
                  </h3>
                  <div className="text-right">
                    <span className="font-display text-2xl text-[#9A7B4F] tabular-price">
                      {activeRoom.pricePerNight}
                    </span>
                    <span className="block text-[11px] text-[#5A564D]">gecəlik / təxmini</span>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-3 gap-4 border-b border-[#1C1B18]/12 pb-6 text-[13px]">
                  <div className="flex flex-col gap-1">
                    <span className="inline-flex items-center gap-1.5 text-[#5A564D]">
                      <Maximize2 className="h-3.5 w-3.5 stroke-[1.5] text-[#9A7B4F]" />
                      Sahə
                    </span>
                    <span className="font-medium text-[#1C1B18] tabular-price">{activeRoom.size}</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="inline-flex items-center gap-1.5 text-[#5A564D]">
                      <Users className="h-3.5 w-3.5 stroke-[1.5] text-[#9A7B4F]" />
                      Tutum
                    </span>
                    <span className="font-medium text-[#1C1B18]">{activeRoom.guests}</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="inline-flex items-center gap-1.5 text-[#5A564D]">
                      <Mountain className="h-3.5 w-3.5 stroke-[1.5] text-[#9A7B4F]" />
                      Mənzərə
                    </span>
                    <span className="font-medium text-[#1C1B18]">{activeRoom.view}</span>
                  </div>
                </div>

                <p className="mt-6 text-[14.5px] leading-relaxed text-[#5A564D]">
                  {activeRoom.description}
                </p>

                <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-2.5 text-[13px] text-[#1C1B18]">
                  {activeRoom.amenities.map((amenity) => (
                    <li key={amenity} className="flex items-center gap-2">
                      <Check className="h-3.5 w-3.5 shrink-0 stroke-[1.75] text-[#9A7B4F]" />
                      <span>{amenity}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => onReserveRoom(activeRoom.name)}
                  className="mt-8 inline-flex items-center gap-2.5 rounded-full bg-[#131A16] px-7 py-3.5 text-[12px] font-semibold tracking-[0.14em] uppercase text-[#F4EFE6] transition-colors duration-300 hover:bg-[#9A7B4F] cursor-pointer"
                >
                  Bu Otağı Rezerv Et
                  <ArrowUpRight className="h-4 w-4 stroke-[1.75]" />
                </button>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
