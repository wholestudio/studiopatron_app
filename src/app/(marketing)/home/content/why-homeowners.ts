import type { MediaImage } from "@/shared/types/media";

export type WhyUsCard = {
  id: string;
  index: string;
  title: string;
  /** Optional short copy revealed when the plus control is toggled. */
  description?: string;
  image: MediaImage;
  /** When true, card is a placeholder pending Figma content. */
  todo?: boolean;
};

export type WhyHomeownersContent = {
  title: string;
  subtitle: string;
  cards: WhyUsCard[];
};

export const whyHomeownersContent: WhyHomeownersContent = {
  title: "Why Homeowners Choose Us",
  subtitle: "ONE STUDIO, FROM FIRST SKETCH TO HANDOVER",
  cards: [
    {
      id: "one-team",
      index: "01",
      title: "One team, start to finish",
      description:
        "Designers, project managers, and craftsmen under one roof — no hand-offs.",
      image: {
        src: "/images/why-us/01-one-team.png",
        alt: "Studio team reviewing work together",
        width: 420,
        height: 501,
      },
    },
    {
      id: "see-it",
      index: "02",
      title: "See it before we build",
      description:
        "Hyper-realistic 3D views so you approve the look before construction starts.",
      image: {
        src: "/images/why-us/02-see-it.png",
        alt: "Laptop showing a floor plan on a desk",
        width: 420,
        height: 501,
      },
    },
    {
      id: "designed",
      index: "03",
      title: "Designed around how you live",
      description:
        "Layouts and materials tuned to your routines, not a catalogue template.",
      image: {
        src: "/images/why-us/03-designed.png",
        alt: "Living room with sheer curtains and wood panelling",
        width: 420,
        height: 501,
      },
    },
    {
      id: "clear-quote",
      index: "04",
      title: "A clear quote",
      description: "Transparent pricing with scope you can follow line by line.",
      image: {
        src: "/images/why-us/04-clear-quote.png",
        alt: "Green kitchen with wood cabinetry",
        width: 420,
        height: 501,
      },
    },
  ],
};
