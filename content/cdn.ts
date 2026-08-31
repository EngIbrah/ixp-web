export type Benefit = {
  title: string;
  description: string;
};

export const cdnBenefits: Benefit[] = [
  {
    title: "Faster Access",
    description:
      "Deliver content closer to end users, reducing latency and improving response times.",
  },
  {
    title: "Local Content Delivery",
    description:
      "Keep locally requested traffic within Tanzania instead of routing over international networks.",
  },
  {
    title: "Improved Network Efficiency",
    description:
      "Reduce unnecessary international traffic and make better use of available network capacity.",
  },
  {
    title: "Better User Experience",
    description:
      "Support faster and more reliable access to websites, streaming video, and other digital services.",
  },
];

export const cdnHeroCopy = {
  eyebrow: "Content Delivery Partners",
  title: "Bringing Content Closer to Users",
  description:
    "TIX hosts leading Content Delivery Networks, enabling popular digital content to be delivered locally, faster and more efficiently across Tanzania.",
};

export const whyCdnCopy = {
  eyebrow: "Benefits",
  title: "Why CDN At TIX?",
  description:
    "TIX operates the critical routing nodes that anchor national traffic. By linking CDNs, caches, and licensed networks locally, we establish a faster, more secure internet ecosystem.",
};
