interface FooterProps {
  onNavigate?: (page: string) => void;
  isCaseStudy?: boolean;
  isHomepage?: boolean;
}

export default function Footer({ onNavigate, isCaseStudy = false, isHomepage = true }: FooterProps) {
  const handleProjectsClick = (e: React.MouseEvent) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate('home');
      // Wait for navigation to complete, then scroll to projects
      setTimeout(() => {
        const projectsSection = document.getElementById('Projects');
        if (projectsSection) {
          projectsSection.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
  };

  const handleAboutClick = (e: React.MouseEvent) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate('about');
    }
  };

  const handleContactClick = (e: React.MouseEvent) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate('contact');
    }
  };

  // Determine projects label based on page context
  const projectsLabel = isCaseStudy ? 'All projects' : 'Projects';

  return (
    <footer className="bg-[#2F4DA0] text-white px-6 py-12">
  <div className="max-w-6xl mx-auto flex flex-col gap-8 lg:flex-row lg:justify-between lg:items-start">
    
    {/* Left side */}
    <div className="flex flex-col gap-3">
      <h2 className="text-lg font-semibold">Get in Touch</h2>
      <p className="text-white/80">esmeefulcherdesign@gmail.com</p>
    </div>

    {/* Right side */}
    <div className="flex flex-col gap-2 lg:text-right">
      <a className="text-white/80 hover:text-white transition">About</a>
      <a className="text-white/80 hover:text-white transition">Contact</a>
      <a className="text-white/80 hover:text-white transition">Projects</a>
    </div>

  </div>

  {/* Bottom */}
  <div className="max-w-6xl mx-auto mt-10 pt-6 border-t border-white/20 text-sm text-white/60">
    © 2026 Esmee Fulcher. All rights reserved.
  </div>
</footer>
  );
}