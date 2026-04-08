import { useState } from 'react';
import { Menu, CircleX } from 'lucide-react';

interface NavigationProps {
  isCaseStudy?: boolean;
  onNavigate?: (page: string) => void;
}

export default function Navigation({ isCaseStudy = false, onNavigate }: NavigationProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Always show all links
  const navLinks = [
    { label: isCaseStudy ? 'all projects' : 'projects', href: 'projects' },
    { label: 'about', href: 'about' },
    { label: 'contact', href: 'contact' },
  ];

  const handleClick = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);

    if (!onNavigate) return;

    if (href === 'projects') {
      // Always go home first
      onNavigate('home');

      // Then scroll to projects
      setTimeout(() => {
        const projectsSection = document.getElementById('projects');
        if (projectsSection) {
          projectsSection.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      onNavigate(href);
    }
  };

  const handleLogoClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate('home');
    }
  };

  return (
    <nav className="w-full bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-40">
      
      {/* Desktop & Tablet */}
      <div className="hidden md:flex items-center justify-between px-8 lg:px-12 py-5">
        
        {/* Logo */}
        <a
          href="#"
          onClick={handleLogoClick}
          className="
  font-semibold 
  text-[28px] lg:text-[32px] 
  tracking-tight
  text-[#2F4DA0] 
  hover:text-[#243c80]
  hover:opacity-80 
  transition
"
        >
          esmee fulcher.
        </a>

        {/* Links */}
        <div className="flex items-center gap-10 lg:gap-14">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => handleClick(e, link.href)}
              className="
                text-[18px] lg:text-[20px] 
                text-text-secondary 
                hover:text-[#2F4DA0] 
                transition 
                relative
                after:absolute after:left-0 after:-bottom-1 
                after:h-[2px] after:w-0 
                after:bg-[#2F4DA0] 
                after:transition-all
                hover:after:w-full
              "
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>

      {/* Mobile */}
      <div className="md:hidden flex items-center justify-between px-6 py-5">
        <a
          href="#"
          onClick={handleLogoClick}
          className="
            font-semibold 
            text-[28px] 
            tracking-tight
            text-[#2F4DA0] 
            hover:text-[#2F4DA0] 
            transition
          "
        >
          esmee fulcher.
        </a>

        <button
          onClick={() => setIsMobileMenuOpen(true)}
          className="p-2 text-text-secondary hover:text-[#2F4DA0] transition"
          aria-label="Open menu"
        >
          <Menu size={30} />
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
  <div className="md:hidden absolute top-full left-0 w-full z-50">
    
    {/* Panel */}
    <div className="
      bg-white 
      border-b border-gray-200 
      shadow-md
      px-6 py-6
      flex flex-col gap-6
    ">
      
      {navLinks.map((link) => (
        <a
          key={link.label}
          href={link.href}
          onClick={(e) => handleClick(e, link.href)}
          className="
            text-[22px] 
            font-medium
            text-text-primary 
            hover:text-[#2F4DA0] 
            transition
          "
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