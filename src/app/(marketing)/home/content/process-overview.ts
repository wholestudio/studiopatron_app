export type ProcessStepSummary = {
  id: string;
  index: string;
  title: string;
  description: string;
};

export type ProcessOverviewContent = {
  /** TODO: heading cut off in Figma screenshots (starts with "H"). Replace when design confirms. */
  heading: string;
  steps: ProcessStepSummary[];
};

export const processOverviewContent: ProcessOverviewContent = {
  heading: "TODO: Process overview heading (cut off in Figma — starts with “H”)",
  steps: [
    {
      id: "consultation",
      index: "01",
      title: "Consultation",
      description: "We learn about your space, budget and timeline",
    },
    {
      id: "design",
      index: "02",
      title: "Design",
      description: "Concept, 3D visualisation and material selection.",
    },
    {
      id: "approvals",
      index: "03",
      title: "Approvals",
      description:
        "We handle the approvals with the authorities and the building management.",
    },
    {
      id: "construction",
      index: "04",
      title: "Construction & Fit-Out",
      description:
        "Renovation, MEP systems, joinery and installation, managed by our in-house team.",
    },
    {
      id: "handover",
      index: "05",
      title: "Handover",
      description: "Furnished, styled and ready to move in.",
    },
  ],
};
