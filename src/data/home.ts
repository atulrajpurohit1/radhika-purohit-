import type {
  BannerItem,
  ContactInfo,
  NavLink,
  ServiceCard,
  SiteName,
  SocialLink,
  Stat,
  Testimonial,
} from "@/types";

export const siteName: SiteName = { first: "Radhika", last: "Purohit" };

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

export const heroContent = {
  eyebrow: "Therapy · Education · Research · Art",
  headingLines: ["Making space", "for what *words*", "*can't reach*."],
  badgeText: "Therapy · Education · Research · Art · ",
  stat: { value: "10+", label: "Years Of experience" } satisfies Stat,
  image: {
    src: "/images/placeholders/portrait.svg",
    alt: "Portrait of Radhika Purohit",
  },
};

export const aboutContent = {
  eyebrow: "About Me",
  paragraph:
    "I'm Radhika Purohit — an *expressive arts therapist, educator and artist*. I work across studios, classrooms and policy rooms, using movement, sound, image and word to help people and *institutions grow*.",
  stats: [
    { value: "10+", label: "Years across practice" },
    { value: "2,000+", label: "Session hours" },
    { value: "600+", label: "Students reached" },
  ] satisfies Stat[],
};

export const servicesContent = {
  eyebrow: "Three Threads, One Practice",
  heading: "Ways we can *work together* — and what I make",
  services: [
    {
      id: "expressive-arts-therapy",
      title: "Expressive Arts",
      subtitle: "Therapy",
      image: {
        src: "/images/placeholders/service-placeholder.svg",
        alt: "Expressive Arts Therapy",
      },
      href: "/work-with-me#expressive-arts-therapy",
      colorToken: "orange",
    },
    {
      id: "education-teacher-training",
      title: "Education & Teacher",
      subtitle: "Training",
      image: {
        src: "/images/placeholders/service-placeholder.svg",
        alt: "Education & Teacher Training",
      },
      href: "/work-with-me#education-teacher-training",
      colorToken: "olive",
    },
    {
      id: "policy-research",
      title: "Policy &",
      subtitle: "Research",
      image: {
        src: "/images/placeholders/service-placeholder.svg",
        alt: "Policy & Research",
      },
      href: "/work-with-me#policy-research",
      colorToken: "blueGrey",
    },
  ] satisfies ServiceCard[],
};

export const excellenceContent = {
  eyebrow: "Three Threads, One Practice",
  heading: "Excellence in Every Project",
  banners: [
    {
      id: "artistic-practice",
      eyebrow: "Crafted with Purpose",
      title: "ARTISTIC PRACTICE",
      subtitle: "Built to Perform",
      image: { src: "/images/placeholders/banner.svg", alt: "Artistic practice" },
      colorToken: "yellow",
    },
    {
      id: "field-professional-work",
      eyebrow: "Crafted with Purpose",
      title: "FIELD & PROFESSIONAL WORK",
      subtitle: "Built to Perform",
      image: {
        src: "/images/placeholders/banner.svg",
        alt: "Field & professional work",
      },
      colorToken: "blue",
    },
    {
      id: "research-projects",
      eyebrow: "Crafted with Purpose",
      title: "RESEARCH PROJECTS",
      subtitle: "Built to Perform",
      image: { src: "/images/placeholders/banner.svg", alt: "Research projects" },
      colorToken: "pink",
    },
    {
      id: "professional-work",
      eyebrow: "Crafted with Purpose",
      title: "PROFESSIONAL WORK",
      subtitle: "Built to Perform",
      image: { src: "/images/placeholders/banner.svg", alt: "Professional work" },
      colorToken: "orange",
    },
  ] satisfies BannerItem[],
};

export const testimonialContent = {
  eyebrow: "Real Words",
  heading: "Client Feedback",
  testimonial: {
    quote:
      "Radhika created a room where I could finally put down what I'd been carrying — without having to explain it first.",
    author: "Therapy client",
    role: "11 sessions",
    avatars: [
      { src: "/images/placeholders/avatar-1.svg", alt: "Client avatar" },
      { src: "/images/placeholders/avatar-2.svg", alt: "Client avatar" },
      { src: "/images/placeholders/avatar-3.svg", alt: "Client avatar" },
    ],
  } satisfies Testimonial,
};

export const contactContent = {
  eyebrow: "Say Hello",
  heading: "Let's Contact *With Me*",
  image: {
    src: "/images/placeholders/contact-photo.svg",
    alt: "Radhika Purohit on a call",
  },
};

export const contactInfo: ContactInfo = {
  phone: "+91 9003 30 1417",
  email: "radhika@gmail.com",
  location: "Warne Park Street, FL 33157, New York",
};

export const footerContent = {
  newsletterConsentLabel: "See updated information and blog tips",
};
