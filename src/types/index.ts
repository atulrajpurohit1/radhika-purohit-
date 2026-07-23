export type ImageField = {
  src: string;
  alt: string;
};

export type NavLink = {
  label: string;
  href: string;
};

export type SocialLink = {
  label: string;
  href: string;
  icon: "facebook" | "instagram" | "linkedin";
};

export type SiteName = {
  first: string;
  last: string;
};

export type Stat = {
  value: string;
  label: string;
};

export type ServiceCard = {
  id: string;
  title: string;
  subtitle: string;
  image: ImageField;
  href: string;
  colorToken: "orange" | "olive" | "blueGrey";
};

export type BannerItem = {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  image: ImageField;
  colorToken: "yellow" | "blue" | "pink" | "orange";
};

export type Testimonial = {
  quote: string;
  author: string;
  role: string;
  avatars: ImageField[];
};

export type ContactInfo = {
  phone: string;
  email: string;
  location: string;
};

export type SectionCopy = {
  eyebrow: string;
  heading: string;
};
