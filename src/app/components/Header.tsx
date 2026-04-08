import { ArrowDown } from 'lucide-react';

export default function Header() {
  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="w-full">
      {/* Hero Section - Responsive background and text */}
      <div className="
        bg-white 
        lg:bg-[#2F4DA0] 
        transition-colors
        px-6 
        py-12 
        md:py-16 
        lg:px-12
        lg:py-20
        xl:px-24
        flex 
        flex-col
      ">
        <div className="text-center py-8 md:py-12 lg:py-16">
          <div className="max-w-2xl lg:max-w-4xl mx-auto">
            <h1 className="font-bold text-[32px] md:text-[48px] lg:text-[56px] xl:text-[64px] leading-tight mb-6 md:mb-8 lg:mb-10 text-[#2F4DA0] lg:text-white tracking-tight">
              Hello, I'm Esmee.
            </h1>
            <p className="text-[16px] md:text-[20px] lg:text-[24px] xl:text-[28px] leading-relaxed text-[#475569] lg:text-white/80 max-w-xl lg:max-w-2xl mx-auto">
              I'm a UX/UI designer focused on creating engaging digital products by focusing on real user needs and thoughtful interaction.
            </p>
          </div>
        </div>
        <button 
          onClick={scrollToProjects}
          className="flex justify-center pb-8 lg:pb-12 cursor-pointer bg-transparent border-none"
          aria-label="Scroll to projects"
        >
          <ArrowDown size={40} className="lg:size-[48px] text-[#2F4DA0] lg:text-white hover:opacity-80 transition-opacity" />
        </button>
      </div>
    </header>
  );
}