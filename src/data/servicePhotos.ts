import type { ServiceCode } from '@/data/shippingGuide';

export const servicePhotos = {
  LTL: { src: '/pallet.webp', alt: 'Forklift operator moving a wrapped load through a warehouse' },
  APP: { src: '/appliances.webp', alt: 'Laundry appliances installed in a home utility room' },
  NDS: { src: '/warehouse.jpg', alt: 'Long rows of pallet racks filled with stock for distribution' },
  ODD: { src: '/courier.webp', alt: 'Courier handling parcels at a delivery van' },
  FAS: { src: '/assembly.webp', alt: 'Carpenter fitting a wooden table with hand tools' },
} satisfies Record<ServiceCode, { src: string; alt: string }>;
