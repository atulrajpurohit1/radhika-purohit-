import type {
  BannerItem,
  ContactInfo,
  NavLink,
  ServiceCard,
  SocialLink,
  Stat,
  Testimonial,
} from "@/types";

export const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Work With Me", href: "/work-with-me" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Writing", href: "/writing" },
  { label: "Connect", href: "/connect" },
];

export const socialLinks: SocialLink[] = [
  { label: "Facebook", href: "#", icon: "facebook" },
  { label: "Instagram", href: "#", icon: "instagram" },
  { label: "LinkedIn", href: "#", icon: "linkedin" },
];

export const heroStat: Stat = { value: "10+", label: "Years Of experience" };

export const aboutStats: Stat[] = [
  { value: "10+", label: "Years Across Practice" },
  { value: "2,000+", label: "Session Hours" },
  { value: "600+", label: "Students Reached" },
];

export const serviceCards: ServiceCard[] = [
  {
    id: "expressive-arts-therapy",
    title: "Expressive Arts Therapy",
    image: "/images/service-expressive-arts.jpg",
    href: "/work-with-me#expressive-arts-therapy",
  },
  {
    id: "education-teacher-training",
    title: "Education & Teacher Training",
    image: "/images/service-education-training.jpg",
    href: "/work-with-me#education-teacher-training",
  },
  {
    id: "policy-research",
    title: "Policy & Research",
    image: "/images/service-policy-research.jpg",
    href: "/work-with-me#policy-research",
  },
];

export const bannerItems: BannerItem[] = [
  {
    id: "artistic-practice",
    eyebrow: "Crafted with Purpose",
    title: "ARTISTIC PRACTICE",
    subtitle: "Built to Perform",
    image: "/images/banner-artistic-practice.jpg",
    colorToken: "yellow",
  },
  {
    id: "field-professional-work",
    eyebrow: "Crafted with Purpose",
    title: "FIELD & PROFESSIONAL WORK",
    subtitle: "Built to Perform",
    image: "/images/banner-field-professional-work.jpg",
    colorToken: "blue",
  },
  {
    id: "research-projects",
    eyebrow: "Crafted with Purpose",
    title: "RESEARCH PROJECTS",
    subtitle: "Built to Perform",
    image: "/images/banner-research-projects.jpg",
    colorToken: "pink",
  },
  {
    id: "professional-work",
    eyebrow: "Crafted with Purpose",
    title: "PROFESSIONAL WORK",
    subtitle: "Built to Perform",
    image: "/images/banner-professional-work.jpg",
    colorToken: "orange",
  },
];

export const testimonial: Testimonial = {
  quote:
    "Radhika created a room where I could finally put down what I'd been carrying — without having to explain it first.",
  author: "Therapy client",
  role: "11 sessions",
  avatars: [
    "/images/avatar-1.jpg",
    "/images/avatar-2.jpg",
    "/images/avatar-3.jpg",
  ],
};

export const contactInfo: ContactInfo = {
  phone: "+91 9003 30 1417",
  email: "radhika@gmail.com",
  location: "Warne Park Street, FL 33157, New York",
};
