export interface HotelRoom {
  id: string;
  name: string;
  size: string;
  guests: string;
  view: string;
  pricePerNight: string;
  description: string;
  amenities: string[];
  image: string;
}

export const HOTEL_ROOMS: HotelRoom[] = [
  {
    id: 'deluxe-forest',
    name: 'Deluxe Meşə Mənzərəli',
    size: '42 m²',
    guests: '2 Qonaq',
    view: 'Qafqaz meşəsi və bağça',
    pricePerNight: '180 ₼',
    description:
      'İsti əhəngdaşı teksturalı divarlar, qoz ağacından mebel və səhər dumanına açılan panoramik eyvanla sakit istirahət.',
    amenities: ['King-size kətan yataq', 'Panoramik eyvan', 'Səhər yeməyi daxil', 'Mərmər vanna otağı'],
    image: '/images/suite-interior.jpg',
  },
  {
    id: 'executive-suite',
    name: 'Executive Terras Suite',
    size: '68 m²',
    guests: '2–3 Qonaq',
    view: 'Dağ silsiləsi və sakit hovuz',
    pricePerNight: '290 ₼',
    description:
      'Geniş qonaq guşəsi, xüsusi açıq terras və axşam çay dəstgahı üçün nəzərdə tutulmuş müstəqil istirahət məkanı.',
    amenities: ['Geniş qonaq otağı', 'Xüsusi açıq terras', 'Samovar xidməti', 'Erkən check-in'],
    image: '/images/hero-estate.jpg',
  },
  {
    id: 'tala-signature',
    name: 'TALA Signature Residence',
    size: '110 m²',
    guests: '4 Qonaq',
    view: '360° Qafqaz panoraması',
    pricePerNight: '460 ₼',
    description:
      'İki yataq otaqlı memarlıq rezidensiyası, xüsusi şöminə zalı və restoran şefindən fərdi süfrə xidməti imkanı.',
    amenities: ['2 yataq otağı', 'Təbii daş şöminə', 'Şəxsi restoran servisi', 'VIP qarşılama'],
    image: '/images/dining-hall.jpg',
  },
];
