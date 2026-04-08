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
  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    onNavigate(caseStudyLink);
  };

  return (
    <div className="flex flex-col gap-3">
      {/* Card */}
      <a
        href="#"
        onClick={handleClick}
        className="
  group
  block w-full 
  bg-white 
  border-[3.5px] border-[#2F4DA0]/60
  rounded-2xl 
  overflow-hidden 
  shadow-sm
  hover:shadow-xl
  hover:border-[#2F4DA0]
  transition-all duration-300
"
      >
        {/* Image wrapper */}
        <div className="p-2 overflow-hidden rounded-2xl">
          <img
            src={imageUrl}
            alt={title}
            className="
              w-full h-auto
              object-cover
              rounded-xl
              transition-transform duration-500
              group-hover:scale-[1.02]
            "
            loading="eager"
            decoding="async"
          />
        </div>
      </a>

      {/* Text */}
      <div className="flex flex-col gap-2">
  <p className="text-sm md:text-base text-text-secondary">
    {subtitle}
  </p>

  <div className="flex items-center justify-between gap-4">
    <h3 className="
      font-semibold 
      text-[22px] md:text-[26px] 
      text-[#2F4DA0] 
      tracking-tight
      transition
    ">
      {title}
    </h3>

    {/* Single CTA */}
    <a
      href="#"
      onClick={handleClick}
      className="
        inline-flex 
        items-center justify-center
        w-fit
        bg-[#2F4DA0] 
        hover:bg-[#243c80] 
        text-white 
        px-4 py-1.5 
        text-sm 
        font-medium
        rounded-md 
        transition
      "
    >
      View
    </a>
  </div>
</div>
    </div>
  );
}