import type { MediaImage } from "@/shared/types/media";

export type ClientTestimonialItem = {
  id: string;
  quote: string;
  author: string;
  role?: string;
  avatar: MediaImage;
  before: MediaImage;
  after: MediaImage;
};

export type ClientTestimonialContent = {
  title: string;
  items: ClientTestimonialItem[];
};

export const clientTestimonialContent: ClientTestimonialContent = {
  title: "Client Testimonial",
  items: [
    {
      id: "freda-collier",
      quote:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.\n\nDuis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.",
      author: "Freda Collier",
      avatar: {
        src: "/images/client.jpg",
        alt: "Portrait of Freda Collier",
        width: 241,
        height: 241,
      },
      before: {
        src: "/images/testimonial/left.png",
        alt: "Room before renovation",
        width: 386,
        height: 720,
      },
      after: {
        src: "/images/testimonial/right.png",
        alt: "Room after renovation",
        width: 386,
        height: 720,
      },
    },
  ],
};
