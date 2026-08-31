export const siteConfig = {
  name: "TIX",
  fullName: "Tanzania Internet eXchange",
  description:
    "TIX is the neutral, independent internet exchange point that lets Tanzanian networks exchange traffic directly — faster, cheaper, and without unnecessary trips overseas.",
  url: "https://tix.or.tz",
  email: "info@tix.or.tz",
  address: {
    org: "TISPA Office",
    line1: "Rm 300, 3rd Floor, Posta House",
    line2: "PO Box 80449, Dar es Salaam, Tanzania",
  },
  social: {
    twitter: "https://twitter.com/",
    linkedin: "https://linkedin.com/",
    facebook: "https://facebook.com/",
  },
};

export type NavLink = {
  label: string;
  href: string;
};

export const mainNav: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Statistics", href: "/network" },
  { label: "Content Delivery", href: "/content-delivery" },
];

export const footerUsefulLinks: NavLink[] = [
  { label: "About TIX", href: "/about" },
  { label: "Peers", href: "/about#peers" },
  { label: "Network & Statistics", href: "/network" },
  { label: "Become a Peer", href: "/contact" },
];

export const footerProjectLinks: NavLink[] = [
  { label: "IPv6 at TIX", href: "/about#network-services" },
  { label: "AS112", href: "/about#network-services" },
  { label: "Content Delivery", href: "/content-delivery" },
];
