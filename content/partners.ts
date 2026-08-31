export type Peer = {
  name: string;
  src?: string;
  opticalScale?: string;
  extraBright?: boolean;
};

export const connectedPeers: Peer[] = [
  { name: 'Airtel', src: '/assets/partners/airtel.png' },
  { name: 'Aptus Solutions', src: '/assets/partners/aptus.png', extraBright: true },
  { name: 'Azam Tv', src: '/assets/partners/azamtv.png' },
  { name: 'Ateb Technologies', src: '/assets/partners/ateb.png' },
  { name: 'Blink', src: '/assets/partners/blink.png' },
  { name: 'Bank of Tanzania', src: '/assets/partners/bot.png', opticalScale: 'scale-[1.25]' },
  { name: 'Capital', src: '/assets/partners/capital.png', opticalScale: 'scale-[1.25]', extraBright: true },
  { name: 'Catnet', src: '/assets/partners/catnet.png', extraBright: true },
  { name: 'Citi', src: '/assets/partners/citi.png' },
  { name: 'Comnet', src: '/assets/partners/comnet.png' },
  { name: 'CRDB Bank', src: '/assets/partners/crdb.png' },
  { name: 'CTV', src: '/assets/partners/ctv.png' },
  { name: 'Dottz', src: '/assets/partners/dottz.png' },
  { name: 'flashnet', src: '/assets/partners/flashnet.png' },
  { name: 'Echo', src: '/assets/partners/echo.png' },
  { name: 'Savana', src: '/assets/partners/savana.png', opticalScale: 'scale-[1.6]', extraBright: true },
  { name: 'eGA', src: '/assets/partners/ega.png', opticalScale: 'scale-[1.2]' },
  { name: 'Exim Bank', src: '/assets/partners/exim.png', opticalScale: 'scale-[1.25]' },
  { name: 'Greentelecom', src: '/assets/partners/greentelecom.png', opticalScale: 'scale-[1.1]' },
  { name: 'Habari', src: '/assets/partners/habari.png', opticalScale: 'scale-[1.35]' },
  { name: 'Halotel', src: '/assets/partners/halotel.png' },
  { name: 'NMB', src: '/assets/partners/nmb.png' },
  { name: 'IPv6 Tanzania', src: '/assets/partners/ipv6.png' },
  { name: 'Liquid Intelligent Technologies', src: '/assets/partners/liquid.png', opticalScale: 'scale-[1.2]' },
  { name: 'MCT', src: '/assets/partners/mct.png' },
  { name: 'NetSolutions', src: '/assets/partners/netsolution.png' },
  { name: 'NexusNet', src: '/assets/partners/nexusnet.png' },
  { name: 'SatCoNet', src: '/assets/partners/sat.png', opticalScale: 'scale-[1.2]', extraBright: true },
  { name: 'SEACOM', src: '/assets/partners/seacom.png' },
  { name: 'Selcom', src: '/assets/partners/selcom.png' },
  { name: 'SimbaNet', src: '/assets/partners/simbanet.png', extraBright: true },
  { name: 'Simply Connect', src: '/assets/partners/simply.png' },
  { name: 'TCRA', src: '/assets/partners/tcra.png', extraBright: true },
  { name: 'TERNET', src: '/assets/partners/ternet.png', opticalScale: 'scale-[1.5]' },
  { name: 'GEEZNET', src: '/assets/partners/geeznet.png' },
  { name: 'Wincable', src: '/assets/partners/wincable.png' },
  { name: 'Is', src: '/assets/partners/is.png' },
  { name: 'Gadget', src: '/assets/partners/gadget.png' },
  { name: 'Bell', src: '/assets/partners/bell.png' },
  { name: 'TPA', src: '/assets/partners/tpa.png', opticalScale: 'scale-[1.25]', extraBright: true },
  { name: 'TRA', src: '/assets/partners/tra.png', opticalScale: 'scale-[1.25]' },
  { name: 'TTCL', src: '/assets/partners/ttcl.png' },
  { name: 'Tunnel', src: '/assets/partners/tunnel.png' },
  { name: 'Vodacom', src: '/assets/partners/voda.png' },
  { name: 'Wia', src: '/assets/partners/wia.png' },
  { name: 'Wingu Africa', src: '/assets/partners/wingu.png' },
  { name: 'YAS', src: '/assets/partners/yas.png', opticalScale: 'scale-[1.35]' },
  { name: 'Zantel', src: '/assets/partners/zanu.png' },
];

export type Project = {
  title: string;
  description: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    title: "Dar es Salaam IXP (TIX)",
    description:
      "The founding, primary exchange point connecting Tanzania's largest concentration of ISPs and networks since 2004.",
  },
  {
    title: "Dar es Salaam",
    description:
      "Introducing our new Content Delivery upgrades — where the TIX network gets faster, more direct routes to global content, right here in Dar es Salaam.",
    featured: true,
  },
  {
    title: "Regional Exchange Points",
    description:
      "Extending local peering to additional regions so traffic stays close to the communities that generate it.",
  },
  {
    title: "IPv6 Deployment",
    description:
      "Supporting native IPv6 peering across the fabric for all participating networks.",
  },
  {
    title: "Route Servers",
    description:
      "Scalable multilateral peering through route servers, reducing the need for individual bilateral sessions.",
  },
];

export type CDNPartner = {
  name: string;
};

export const cdnPartners: CDNPartner[] = [
  { name: "Google GGC" },
  { name: "CDN77" },
  { name: "Akamai" },
  { name: "Cloudflare" },
  { name: "Microsoft" },
];

export type PartnerCategory = {
  title: string;
  description: string;
  partners: string[];
};

export const partnerCategories: PartnerCategory[] = [
  {
    title: "Strategic Partners",
    description:
      "A network of the forefront of Tanzania's digital infrastructure, working with regulators and industry bodies.",
    partners: ["TCRA", "TISPA", "Ministry of ICT"],
  },
  {
    title: "Connectivity Partners",
    description:
      "Networks bringing high-capacity, reliable connectivity into and across Tanzania.",
    partners: ["SEACOM", "Liquid Telecom", "WIOCC"],
  },
  {
    title: "Co-Location Partners",
    description:
      "Facilities hosting TIX infrastructure and providing secure, resilient rack space and power.",
    partners: ["Posta House DC", "Raha Data Centre"],
  },
];
