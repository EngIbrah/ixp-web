export type IXPLocation = {
  code: string;
  name: string;
  city: string;
  description: string;
};

export const ixpLocations: IXPLocation[] = [
  {
    code: "TIX",
    name: "Tanzania Internet Exchange (TIX)",
    city: "Dar es Salaam",
    description:
      "The original and largest exchange point, hosting the majority of national and international peers.",
  },
  {
    code: "AIXP",
    name: "Arusha IXP (AIXP)",
    city: "Arusha",
    description:
      "Serving the northern zone, giving networks in Arusha a local, low-latency peering point.",
  },
  {
    code: "DIXP",
    name: "Dodoma IXP (DIXP)",
    city: "Dodoma",
    description:
      "Connecting networks in the capital city, supporting government and public-sector connectivity.",
  },
  {
    code: "ZIXP",
    name: "Zanzibar IXP (ZIXP)",
    city: "Zanzibar",
    description:
      "Keeping island traffic local and reducing dependency on undersea cable transit for regional content.",
  },
  {
    code: "MIXP",
    name: "Mwanza IXP (MWIXP)",
    city: "Mwanza",
    description:
      "Anchoring peering for the Lake Zone, one of the fastest growing regions for ISP connectivity.",
  },
  {
    code: "MBIXP",
    name: "Mbeya IXP (MBEIXP)",
    city: "Mbeya",
    description:
      "Extending the exchange fabric to the southern highlands, linking cross-border traffic more efficiently.",
  },
];

export const ourIXPsList = [
  "Dar es Salaam IXP",
  "Dodoma IXP",
  "Arusha IXP",
  "Mbeya IXP",
  "Mwanza IXP",
  "Zanzibar IXP",
];

export const ixOperationsCopy = {
  eyebrow: "National Interconnectivity",
  title: "Internet Exchange (IX) Operations",
  description:
    "TISPA manages Internet Exchange Points (IXPs), strategic facilities where diverse networks connect directly to exchange traffic. These IXPs enable efficient data transmission between ISPs, content providers, and other network operators.",
};
