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
};
export type ServiceCode = keyof typeof shippingGuide;

