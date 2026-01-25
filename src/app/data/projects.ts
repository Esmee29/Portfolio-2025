export interface Project {
  id: number;
  title: string;
  subtitle: string;
  imageUrl: string;
  caseStudyLink: string; // This will appear in the URL as /caseStudyLink
}

// Editable project data - customize each project here
// Images should be placed in /public/images/ and referenced as "/images/filename.jpg"
// caseStudyLink will appear in the browser URL (e.g., "supersonic" becomes /supersonic)
export const projects: Project[] = [
  {
    id: 1,
    title: "Supersonic",
    subtitle: "Mobile ticketing & events app",
    imageUrl: "/images/Supersonic.jpg",
    caseStudyLink: "supersonic" // URL: /supersonic
  },
  {
    id: 2,
    title: "Parenting Pod",
    subtitle: "Podcast & meditation app for parents",
    imageUrl: "/images/Parenting-Pod.png",
    caseStudyLink: "parenting-pod" // URL: /parenting-pod
  },
  {
    id: 3,
    title: "Arc & Ash",
    subtitle: "Premium furniture e-commerce website",
    imageUrl: "/images/Arc-&-Ash.png",
    caseStudyLink: "arc-and-ash" // URL: /arc-and-ash
  }
];