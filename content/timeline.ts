export type TimelinePeriod = {
  id: string;
  years: string;
  events: string[];
};

export const timelinePeriods: TimelinePeriod[] = [
  {
    id: "2024-2026",
    years: "2024 - 2026",
    events: [
      "Peering began with the first connection to Tulisa.com.",
      "TIX platform modernized.",
      "Network expanded peering infrastructure to reach more internet exchange centers.",
      "The number of peers stabilized reaching 30, as more ISPs joined for both business and international content providers on regional traffic.",
      "Over 20 years peers, with significant contributions from international content providers and regional ISPs.",
    ],
  },
  {
    id: "2019-2023",
    years: "2019 - 2023",
    events: ["IPv6 adoption accelerated across the fabric."],
  },
  {
    id: "2014-2018",
    years: "2014 - 2018",
    events: ["Regional exchange points established outside Dar es Salaam."],
  },
  {
    id: "2009-2013",
    years: "2009 - 2013",
    events: ["Route server infrastructure introduced for scalable peering."],
  },
  {
    id: "2003-2008",
    years: "2003 - 2008",
    events: ["TIX founded in Dar es Salaam as Tanzania's first IXP."],
  },
];

export type Achievement = {
  title: string;
  description: string;
};

export const achievements: Achievement[] = [
  {
    title: "IPv6 Enabled",
    description: "Supporting next-generation internet infrastructure.",
  },
  {
    title: "National Reach",
    description: "Multiple locations interconnected across Tanzania.",
  },
  {
    title: "37+ Active Members",
    description: "Growing community of ISPs and content providers.",
  },
];

export type NetworkService = {
  title: string;
  description: string;
};

export const networkServices: NetworkService = {
  title: "Advanced Network Services at TIX",
  description:
    "TIX supports a range of advanced network services offered to peering ISPs. As they exchange traffic locally, ISPs benefit from lower latency, reduced international transit costs, and increased reliability.",
};

export const ipv6Service: NetworkService = {
  title: "IPv6 at TIX",
  description:
    "TIX peers can interconnect using native IPv6 addressing on the TIX switching fabric. Our IPv6-enabled route servers make it simple for new and existing peers to enable dual-stack peering.",
};

export const as112Service: NetworkService = {
  title: "AS112 at TIX",
  description:
    "TIX hosts an AS112 anycast node that absorbs misdirected reverse-DNS traffic locally, reducing unnecessary international bandwidth usage and improving resolution times.",
};
