import type { ServiceEntry } from '@/components/RateRow';

export const SERVICES: ServiceEntry[] = [
  {
    code: 'LTL',
    name: 'Less than truckload',
    description:
      'Palletized freight that does not fill a trailer. We consolidate, route and deliver across Wisconsin and the Midwest on scheduled lanes.',
    bullets: [
      'Same-day quotes and next-day metro pickup',
      'Pallet, crate and shrink-wrapped handling',
      'Liftgate and inside delivery available',
    ],
  },
  {
    code: 'APP',
    name: 'Appliance delivery and installation',
    description:
      'Washers, dryers, refrigerators and ranges moved from store or warehouse to the room where they are used — and hooked up properly.',
    bullets: [
      'Stair carry and old-unit haul-away',
      'Water line and power hookup by trained crews',
      'Delivery windows confirmed by phone',
    ],
  },
  {
    code: 'NDS',
    name: 'National distribution services',
    description:
      'One origin, many destinations. We run your regional distribution from Milwaukee to a multi-state delivery schedule.',
    bullets: [
      'Multi-stop route planning from a single manifest',
      'Weekly scheduled lanes to six states',
      'Proof of delivery on every stop',
    ],
  },
  {
    code: 'ODD',
    name: 'On demand delivery',
    description:
      'When it has to move today. Straight-through courier runs across the Milwaukee metro and point-to-point statewide.',
    bullets: [
      'Dispatch within the hour, metro wide',
      'Direct drive, no cross-docking',
      'Photo and signature confirmation',
    ],
  },
  {
    code: 'FAS',
    name: 'Furniture assembly',
    description:
      'Flat-packed office and residential furniture delivered, built and placed — one crew from box to assembled.',
    bullets: [
      'Delivery, assembly and placement in one visit',
      'Packaging removed and taken away',
      'Office and showroom scheduling available',
    ],
  },
];
