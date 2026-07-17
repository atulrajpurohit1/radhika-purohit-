export type NavLink = {
  label: string;
  href: string;
};

export type SocialLink = {
  label: string;
  href: string;
  icon: "facebook" | "instagram" | "linkedin";
};

export type Stat = {
  value: string;
  label: string;
};

export type ServiceCard = {
  id: string;
  title: string;
  image: string;
  href: string;
};

export type BannerItem = {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  image: string;
  colorToken: "yellow" | "blue" | "pink" | "orange";
};

export type Testimonial = {
  quote: string;
  author: string;
  role: string;
  avatars: string[];
};

export type ContactInfo = {
  phone: string;
  email: string;
  location: string;
};
