export type FaqItem = {
  id: string;
  question: string;
  /** Expandable answer — Figma only shows the closed row; replace TODOs when copy is ready. */
  answer: string;
};

export type FaqContent = {
  title: string;
  items: FaqItem[];
};

export const faqContent: FaqContent = {
  title: "FAQ",
  items: [
    {
      id: "process",
      question: "How does the design process work?",
      answer:
        "TODO: Replace with final FAQ answer. We start with consultation, then design, approvals, construction, and handover.",
    },
    {
      id: "timeline",
      question: "How does the design process work?",
      answer: "TODO: Replace with final FAQ answer for timeline / delivery.",
    },
    {
      id: "pricing",
      question: "How does the design process work?",
      answer: "TODO: Replace with final FAQ answer for pricing and quotes.",
    },
    {
      id: "scope",
      question: "How does the design process work?",
      answer: "TODO: Replace with final FAQ answer for project scope.",
    },
    {
      id: "warranty",
      question: "How does the design process work?",
      answer: "TODO: Replace with final FAQ answer for warranty and support.",
    },
  ],
};
