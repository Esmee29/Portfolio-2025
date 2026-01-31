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
        const projectsSection = document.getElementById('projects');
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
  const projectsLabel = isCaseStudy ? 'all projects' : 'Projects';

  return (
    <footer className="w-full bg-black text-white px-6 md:px-12 py-12 md:py-16 mt-24">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start gap-8">
          <div>
            <h3 className="font-['Inter:Bold',sans-serif] font-bold text-[24px] md:text-[32px] mb-4">
              Get in Touch
            </h3>
            <a 
                  href="mailto:esmeefulcherdesign@gmail.com?subject=Portfolio%20Enquiry%20%E2%80%94%20Esmee"
                  className="text-[18px] md:text-[20px] text-[#ec4926] hover:underline transition-all"
                >
                  esmeefulcherdesign@gmail.com
                </a>
          </div>
          
          <div className="flex flex-col gap-3">
            <a 
              href="#about"
              onClick={handleAboutClick}
              className="font-['Inter:Regular',sans-serif] text-[16px] md:text-[18px] hover:text-[#ec4926] transition-colors"
            >
              About
            </a>
            <a 
              href="#contact"
              onClick={handleContactClick}
              className="font-['Inter:Regular',sans-serif] text-[16px] md:text-[18px] hover:text-[#ec4926] transition-colors"
            >
              Contact
            </a>
            <a 
              href="#projects"
              onClick={handleProjectsClick}
              className="font-['Inter:Regular',sans-serif] text-[16px] md:text-[18px] hover:text-[#ec4926] transition-colors"
            >
              {projectsLabel}
            </a>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-gray-700">
          <p className="font-['Inter:Light',sans-serif] font-light text-[14px] text-gray-400">
  © 2026 Esmee Fulcher. All rights reserved.
</p>

        </div>
      </div>
    </footer>
  );
}