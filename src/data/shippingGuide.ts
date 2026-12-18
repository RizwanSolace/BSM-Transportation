export const shippingGuide = {
  LTL: {
    need: 'Ship pallets or crates',
    example: 'A machine shop sending two skids of boxed parts to a customer with a receiving dock.',
    prepare: 'Record each skid’s packed dimensions and weight. Tell dispatch if pieces can be stacked and whether a forklift is available at either end.',
  },
  APP: {
    need: 'Deliver an appliance',
    example: 'A retailer arranging delivery of a refrigerator from its warehouse to a customer’s kitchen.',
    prepare: 'List the appliance model, floor level, narrow turns and doorway widths. Mention any hookup or old-unit removal you want included.',
  },
  NDS: {
    need: 'Coordinate multiple stops',
    example: 'A supplier replenishing several stores from a single Milwaukee pickup.',
    prepare: 'Group pieces by destination. For each stop, include its receiving hours, contact and any appointment requirements.',
  },
  ODD: {
    need: 'Move a time-sensitive item',
    example: 'A repair crew waiting for a replacement part that is ready for pickup across town.',
    prepare: 'Give the earliest release time and latest acceptable arrival. Include a contact who can hand the piece directly to the driver.',
  },
  FAS: {
    need: 'Deliver and assemble furniture',
    example: 'An office receiving flat-packed desks that need to be assembled and placed in different rooms.',
    prepare: 'List the furniture models and carton count. Describe the final room layout, building access and any elevator reservation.',
  },
  REEFER: {
    need: 'Ship a temperature-controlled load',
    example: 'A produce supplier shipping chilled pallets to a grocery distribution center.',
    prepare: 'Include the product, required temperature range and units, pallet count, and pickup and receiving hours.',
  },
  FTL: {
    need: 'Book a full trailer',
    example: 'A manufacturer booking a dedicated trailer for a large outbound order.',
    prepare: 'Include the pallet count, dimensions, total loaded weight and dock appointments. Mention any special trailer requirements.',
  },
};
export type ServiceCode = keyof typeof shippingGuide;

