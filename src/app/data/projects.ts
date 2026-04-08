export interface Project {
  id: number;
  title: string;
  subtitle: string;
  imageUrl: string;      // Project card image (optimised, smaller)
  heroImageUrl: string;  // Case study hero image (large, high-res)
  caseStudyLink: string;
}

// Images live in /public/images/
// Card images are optimised for grids
// Hero images are full-resolution for case studies

export const projects: Project[] = [
  {
    id: 1,
    title: "Supersonic",
    subtitle: "Designed a faster ticket access flow for high-pressure live events",
    imageUrl: "/images/Supersonic.png",
    heroImageUrl: "/images/Supersonic.png",
    caseStudyLink: "supersonic",
  },
  {
    id: 2,
    title: "Parenting Pod",
    subtitle: "Helping busy parents find relevant content in seconds",
    imageUrl: "/images/Parenting-Pod.png",
    heroImageUrl: "/images/Parenting-Pod.png",
    caseStudyLink: "parenting-pod",
  },
  {
    id: 3,
    title: "Arc & Ash",
    subtitle: "Improved product discovery for high-end furniture shoppers",
    imageUrl: "/images/Arc-&-Ash.png",
    heroImageUrl: "/images/Arc-&-Ash.png",
    caseStudyLink: "arc-and-ash",
  },
];
