export type Stat = {
  value: string;
  label: string;
};

export const heroStats: Stat[] = [
  { value: "37", label: "Peering Networks" },
  { value: "6", label: "IXP Locations" },
  { value: "300+", label: "Traffic Capacity (Gbps)" },
  { value: "100+", label: "Available Ports" },
];

export const facilitationCopy = {
  title: "Facilitating Local Internet Traffic Exchange",
  description:
    "To provide a local facility for the exchange of internet traffic. This is usually best done by an independent body like an industry association. We did and do encourage ISPs in Tanzania to connect their networks with each other and transfer traffic more directly.",
};
