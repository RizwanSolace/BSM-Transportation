import type { ServiceCode } from '@/data/shippingGuide';

export const servicePhotos = {
  REEFER: { src: '/reefer-truck.png', alt: 'Refrigerated semi-trailer backed into a distribution center loading dock' },
  FTL: { src: '/freight-cartons.webp', alt: 'Palletized cartons ready for loading' },
  LTL: { src: '/freight-cartons.webp', alt: 'Cartons stacked on a pallet beside a warehouse forklift' },
  APP: { src: '/appliance-loading.webp', alt: 'Delivery worker guiding a boxed appliance onto a truck' },
  NDS: { src: '/distribution-docks.webp', alt: 'Overhead view of trailers lined up at distribution loading bays' },
  ODD: { src: '/parcel-receipt.webp', alt: 'Courier handing a parcel directly to its recipient' },
  FAS: { src: '/assembly.webp', alt: 'Carpenter fitting a wooden table with hand tools' },
} satisfies Record<ServiceCode, { src: string; alt: string }>;

