import { useState } from 'react';
import { Menu, CircleX } from 'lucide-react';

interface NavigationProps {
  isHomepage?: boolean;
  isCaseStudy?: boolean;
  onNavigate?: (page: string) => void;
}

export default function Navigation({ isHomepage = true, isCaseStudy = false, onNavigate }: NavigationProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [];

  // Add Projects link when not on homepage
  if (!isHomepage) {
    const projectsLabel = isCaseStudy ? 'All Projects' : 'projects';
    navLinks.push({ label: projectsLabel, href: 'projects' });
  }

  // Add About and Contact links
  navLinks.push(
    { label: 'about', href: 'about' },
    { label: 'contact', href: 'contact' }
  );

  const handleClick = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    // Close mobile menu first
    setIsMobileMenuOpen(false);
    
    if (!onNavigate) return;

    // If clicking projects link, go to homepage and scroll to projects
    if (href === 'projects') {
      onNavigate('home');
      // Wait for navigation to complete, then scroll to projects
      setTimeout(() => {
        const projectsSection = document.getElementById('projects');
        if (projectsSection) {
          projectsSection.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      // Navigate to about or contact page
      onNavigate(href);
    }
  };

  return (
    <nav className="w-full bg-white border-b border-gray-200">
      {/* Desktop & Tablet Navigation */}
      <div className="hidden md:flex items-center justify-between px-8 lg:px-12 py-6">
        <a 
          href="#"
          onClick={(e) => {
            e.preventDefault();
            if (!isHomepage && onNavigate) {
              onNavigate('home');
            }
          }}
          className={`font-['Inter:Bold',sans-serif] font-bold text-[32px] lg:text-[36px] text-black transition-colors ${!isHomepage ? 'hover:text-[#ec4926] cursor-pointer' : 'cursor-default'}`}
        >
          esmee fulcher.
        </a>
        <div className="flex items-center gap-12 lg:gap-16">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => handleClick(e, link.href)}
              className="font-['Inter:Regular',sans-serif] text-[18px] lg:text-[20px] text-black hover:text-[#ec4926] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className="md:hidden flex items-center justify-between px-6 py-6">
        <a 
          href="#"
          onClick={(e) => {
            e.preventDefault();
            if (!isHomepage && onNavigate) {
              onNavigate('home');
            }
          }}
          className={`font-['Inter:Bold',sans-serif] font-bold text-[32px] text-black transition-colors ${!isHomepage ? 'hover:text-[#ec4926] cursor-pointer' : 'cursor-default'}`}
        >
          esmee fulcher.
        </a>
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="p-2 text-black hover:text-[#ec4926] transition-colors"
          aria-label="Toggle menu"
        >
          <Menu size={32} strokeWidth={2.5} />
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 bg-white z-50">
          <div className="flex items-center justify-between px-6 py-6 border-b border-gray-200">
            <a 
              href="#"
              onClick={(e) => {
                e.preventDefault();
                setIsMobileMenuOpen(false);
                if (!isHomepage && onNavigate) {
                  onNavigate('home');
                }
              }}
              className={`font-['Inter:Bold',sans-serif] font-bold text-[32px] text-black transition-colors ${!isHomepage ? 'hover:text-[#ec4926] cursor-pointer' : 'cursor-default'}`}
            >
              esmee fulcher.
            </a>
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="p-2 text-black hover:text-[#ec4926] transition-colors"
              aria-label="Close menu"
            >
              <CircleX size={32} />
            </button>
          </div>
          <div className="flex flex-col gap-8 px-6 py-12">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleClick(e, link.href)}
                className="font-['Inter:Regular',sans-serif] text-[28px] text-black hover:text-[#ec4926] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}