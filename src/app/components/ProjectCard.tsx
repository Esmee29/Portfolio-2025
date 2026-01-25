import { useState } from 'react';

interface ProjectCardProps {
  title: string;
  subtitle: string;
  imageUrl: string;
  caseStudyLink: string;
  onNavigate: (page: string) => void;
}

export default function ProjectCard({ title, subtitle, imageUrl, caseStudyLink, onNavigate }: ProjectCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    onNavigate(caseStudyLink);
  };

  return (
    <div className="flex flex-col gap-4">
      {/* Image with hover tooltip */}
      <a
        href="#"
        onClick={handleClick}
        className="relative block w-full aspect-[4/3] overflow-hidden rounded-lg group bg-gray-200 border-4 border-[#ec4926] cursor-pointer"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <img
          src={imageUrl}
          alt={title}
          className="w-full h-full object-cover"
          loading="lazy"
          style={{ imageRendering: 'crisp-edges' }}
        />
        
        {/* Desktop hover tooltip */}
        {isHovered && (
          <div className="hidden lg:flex absolute inset-0 bg-black/50 items-center justify-center">
            <span className="font-['Inter:Regular',sans-serif] text-white text-[20px] underline">
              View Case Study
            </span>
          </div>
        )}
      </a>

      {/* Text content */}
      <div className="flex flex-col gap-2">
        <p className="font-['Inter:Regular',sans-serif] text-[16px] md:text-[18px] text-gray-600">
          {subtitle}
        </p>
        <div className="flex items-center justify-between gap-4">
          <h3 className="font-['Inter:Bold',sans-serif] font-bold text-[24px] md:text-[28px] text-black">
            {title}
          </h3>
          {/* Mobile & Tablet "view project" link */}
          <a
            href="#"
            onClick={handleClick}
            className="lg:hidden font-['Inter:Regular',sans-serif] text-[16px] md:text-[18px] text-[#ec4926] underline whitespace-nowrap"
          >
            View Case Study
          </a>
        </div>
      </div>
    </div>
  );
}