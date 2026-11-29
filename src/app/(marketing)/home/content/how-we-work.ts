import type { MediaImage } from "@/shared/types/media";

export type HowWeWorkStep = {
  id: string;
  index: string;
  title: string;
  description: string;
  image: MediaImage;
};

export type HowWeWorkContent = {
  title: string;
  subtitle: string;
  steps: HowWeWorkStep[];
};

const stepImage = (
  src: string,
  alt: string,
): MediaImage => ({
  src,
  alt,
  width: 771,
  height: 422,
});

export const howWeWorkContent: HowWeWorkContent = {
  title: "How We Work",
  subtitle: "A CLEAN & TRANSPARENT PROCESS",
  steps: [
    {
      id: "consultation",
      index: "01",
      title: "Consultation",
      description:
        "We map your space, routines, and taste. No commitments — just clarity on what your home could be.",
      image: stepImage(
        "/images/How We Work/Consultation.png",
        "Designers consulting with a client around a coffee table",
      ),
    },
    {
      id: "envision",
      index: "02",
      title: "Envision",
      description:
        "We walk the raw space with you, align on the brief, and shape a clear vision before anything is built.",
      image: stepImage(
        "/images/How We Work/envision-2.png",
        "Designers reviewing plans on a laptop inside a home under construction",
      ),
    },
    {
      id: "create",
      index: "03",
      title: "Create",
      description:
        "Concepts, materials, and detailed drawings come together so you can see the home take form on paper and in samples.",
      image: stepImage(
        "/images/How We Work/create-3.png",
        "Split view of a finished living space and its architectural wireframe with material samples",
      ),
    },
    {
      id: "experience",
      index: "04",
      title: "Experience",
      description:
        "Visualise the transformation — from shell to finished rooms — before we move into full execution.",
      image: stepImage(
        "/images/How We Work/experience-5.png",
        "Diagonal before-and-after of a raw concrete shell transforming into a furnished living room",
      ),
    },
    {
      id: "deliver",
      index: "05",
      title: "Deliver",
      description:
        "We hand over a finished home — furnished, styled, and ready for you to live in from day one.",
      image: stepImage(
        "/images/How We Work/Deliver-4.png",
        "Family enjoying a finished open-plan living room and kitchen",
      ),
    },
  ],
};
