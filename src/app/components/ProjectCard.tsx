import { useState } from 'react';

interface ProjectCardProps {
  title: string;
  subtitle: string;
  imageUrl: string;
  caseStudyLink: string;
  onNavigate: (page: string) => void;
}

export default function ProjectCard({
  title,
  subtitle,
  imageUrl,
  caseStudyLink,
  onNavigate,
}: ProjectCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    onNavigate(caseStudyLink);
  };

  return (
    <div className="flex flex-col gap-4">
      {/* Image */}
      <a
        href="#"
        onClick={handleClick}
        className="
          relative block w-full overflow-hidden rounded-xl
          bg-[#fdf7f4] border-4 border-[#ec4926] cursor-pointer
        "
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <img
          src={imageUrl}
          alt={title}
          className="
            block w-full h-auto
            object-contain
            select-none
          "
          loading="eager"
          decoding="async"
        />

        {/* Desktop hover overlay */}
        <div
          className={`hidden lg:flex absolute inset-0 items-center justify-center
            bg-black/40 transition-opacity ${
              isHovered ? 'opacity-100' : 'opacity-0'
            }`}
        >
          <span className="text-white text-[20px] underline">
            View Case Study
          </span>
        </div>
      </a>

      {/* Text */}
      <div className="flex flex-col gap-2">
        <p className="text-[16px] md:text-[18px] text-gray-600">
          {subtitle}
        </p>

        <div className="flex items-center justify-between gap-4">
          <h3 className="font-bold text-[24px] md:text-[28px] text-black">
            {title}
          </h3>

          {/* Mobile CTA */}
          <a
            href="#"
            onClick={handleClick}
            className="lg:hidden text-[16px] md:text-[18px] text-[#ec4926] underline whitespace-nowrap"
          >
            View Case Study
          </a>
        </div>
      </div>
    </div>
  );
}
