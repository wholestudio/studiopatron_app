import { routes } from "@/shared/constants/routes";

export type FooterLink = {
  href: string;
  label: string;
  external?: boolean;
};

export type FooterColumn = {
  title: string;
  links: FooterLink[];
};

export type FooterSeoBlock = {
  heading: string;
  paragraphs: string[];
  /** Optional inline link phrases matched in paragraph text. */
  links?: { label: string; href: string }[];
};

export type FooterContent = {
  logo: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  tagline: string;
  social: { id: string; label: string; href: string }[];
  columns: FooterColumn[];
  copyright: string;
  background: {
    src: string;
    alt: string;
  };
  seo: FooterSeoBlock[];
};

export const footerContent: FooterContent = {
  logo: {
    src: "/images/logos/studio-patron-logo.png",
    alt: "Studio Patron — Home Interior Design Studio",
    width: 338,
    height: 86,
  },
  tagline: "HOME INTERIOR DESIGN STUDIO",
  social: [
    { id: "facebook", label: "Facebook", href: "https://www.facebook.com/" },
    { id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/" },
    { id: "instagram", label: "Instagram", href: "https://www.instagram.com/" },
  ],
  columns: [
    {
      title: "Offering",
      links: [
        { href: routes.services, label: "Interiors" },
        { href: routes.products, label: "Furnishing" },
      ],
    },
    {
      title: "Get Inspired",
      links: [
        { href: routes.designIdeas, label: "Design Ideas" },
        { href: routes.blog, label: "Magazine" },
        { href: routes.projects, label: "Live Space TV" },
      ],
    },
    {
      title: "Company",
      links: [
        { href: "/terms", label: "Terms & Conditions" },
        { href: routes.about, label: "About us" },
        { href: "/privacy", label: "Privacy" },
        { href: routes.contact, label: "Our Locations" },
      ],
    },
    {
      title: "Contact",
      links: [
        { href: "tel:1800854556", label: "Call us" },
        { href: "tel:1800854556", label: "1800 854 556" },
        { href: "mailto:careers@studiopatron.com", label: "Email us" },
        {
          href: "mailto:careers@studiopatron.com",
          label: "careers@studiopatron.com",
        },
      ],
    },
  ],
  copyright: "All Right Reserved @Studio Patron 2026",
  background: {
    src: "/images/footer-1.png",
    alt: "Dark bedroom interior used as footer background",
  },
  seo: [
    {
      heading: "Discover Top Home Interior Designers With Studio Patron",
      paragraphs: [
        "Embark on an epic journey of house renovation and transformation with Studio Patron interior designers—a place where your home interior design dreams become a reality! Are you seeking awe-inspiring renovations and interior designs to elevate your home interiors? Look no further! Studio Patron reigns supreme as the unrivalled home interior designer, providing a comprehensive repository of trendy, functional and sensational space-saving design ideas that turn houses into veritable works of art!",
        "Unleash your imagination and let us weave our magic into every corner, as we bring your dream home to life, surpassing all expectations for you and your loved ones. Get ready to be mesmerized and talk to one of our top interior consultants today.",
      ],
      links: [
        { label: "space-saving design ideas", href: routes.designIdeas },
        { label: "home interior designs", href: routes.services },
      ],
    },
    {
      heading: "Our Foray Into Interior Design For Homes",
      paragraphs: [
        "The genesis of our journey began with two visionary friends, Anuj Srivastava and Ramakant Sharma, who set out to reshape the world of interior designs. From those early days to designing over 1,00,000+ residences, Studio Patron has stayed focused on homes that feel personal, practical, and beautifully made.",
      ],
    },
    {
      heading:
        "Studio Patron Best Online Interior Design Options - Discover Your Perfect Fit!",
      paragraphs: [
        "Studio Patron Select offers customizable, budget-friendly modular solutions for trendy kitchens, wardrobes, TV units, bookshelves, and plenty more — with end-to-end installation support.",
      ],
    },
  ],
};
