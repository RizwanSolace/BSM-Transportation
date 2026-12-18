import type { ServiceEntry } from '@/components/RateRow';

export const SERVICES: ServiceEntry[] = [
  {
    code: 'LTL',
    name: 'Less than truckload',
    description:
      'Palletized freight that does not fill a trailer. We consolidate, route and deliver on scheduled lanes across the U.S..',
    bullets: [
      'Pickup windows confirmed by dispatch',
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
      'One origin, many destinations. We coordinate pickups and multi-stop deliveries across all 50 states.',
    bullets: [
      'Multi-stop route planning from a single manifest',
      'Delivery schedules coordinated with each receiving site',
      'Proof of delivery on every stop',
    ],
  },
  {
    code: 'ODD',
    name: 'On demand delivery',
    description:
      'When it has to move today. Request a direct courier run between pickup and delivery addresses.',
    bullets: [
      'Pickup timing confirmed for your route',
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
  {
    code: 'REEFER',
    name: 'Refrigerated freight (reefer)',
    description: 'Ship temperature-sensitive freight in a refrigerated trailer. Give dispatch the required temperature range when requesting a rate.',
    bullets: ['Temperature-controlled transport', 'Pickup and receiving appointments'],
  },
  {
    code: 'FTL',
    name: 'Full truckload',
    description: 'Reserve the full trailer for your shipment, whether your freight fills the space or you need it to travel on its own.',
    bullets: ['Dedicated trailer space', 'Load planning by pallet count and total weight'],
  },
];
