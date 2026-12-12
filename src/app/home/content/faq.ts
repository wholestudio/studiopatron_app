export type FaqItem = {
  id: string;
  question: string;
  answer: string[];
  illustration?: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
};

export type FaqContent = {
  title: string;
  items: FaqItem[];
};

export const faqContent: FaqContent = {
  title: 'FAQ',
  items: [
    {
      id: 'process',
      question: 'How does the design process work?',
      answer: [
        'Every project moves through five stages: Discover, Concept, Design Development, Execution and Handover.',
        'We start by understanding how you live and what you need, agreeing on a style and material palette, then moving to drawings before anything is built. Execution is included when you choose our turnkey service.',
      ],
      illustration: {
        src: '/images/faq/five-stages.jpg',
        alt: 'Five stages process: Discover, Concept, Design, Execute, Handover',
        width: 280,
        height: 210,
      },
    },
    {
      id: 'timeline',
      question: 'How does the design process work?',
      answer: ['TODO: Replace with final FAQ answer for timeline / delivery.'],
    },
    {
      id: 'pricing',
      question: 'How does the design process work?',
      answer: ['TODO: Replace with final FAQ answer for pricing and quotes.'],
    },
    {
      id: 'scope',
      question: 'How does the design process work?',
      answer: ['TODO: Replace with final FAQ answer for project scope.'],
    },
    {
      id: 'warranty',
      question: 'How does the design process work?',
      answer: ['TODO: Replace with final FAQ answer for warranty and support.'],
    },
  ],
};
