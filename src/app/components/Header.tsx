import { ArrowDown } from 'lucide-react';

export default function Header() {
  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="w-full">
      {/* Mobile & Tablet Header - Black background, orange text */}
      <div className="lg:hidden bg-[#0a0a0a] text-[#ec4926] px-6 py-16 md:py-24 min-h-screen flex flex-col">
        <div className="flex-1 flex items-center justify-center">
          <div className="max-w-2xl text-center">
            <h1 className="font-['Inter:Bold',sans-serif] font-bold text-[40px] md:text-[56px] leading-tight mb-8 md:mb-12">
              Hello, I'm Esmee.
            </h1>
            <p className="font-['Inter:Regular',sans-serif] text-[18px] md:text-[24px] leading-relaxed">
              I'm a UX/UI designer passionate about creating engaging digital products by focusing on real user needs and thoughtful interaction.
            </p>
          </div>
        </div>
        <button 
          onClick={scrollToProjects}
          className="flex justify-center pb-12 cursor-pointer bg-transparent border-none"
          aria-label="Scroll to projects"
        >
          <ArrowDown size={40} className="text-[#ec4926] hover:opacity-80 transition-opacity" />
        </button>
      </div>

      {/* Desktop Header - Orange background, black text */}
      <div className="hidden lg:flex bg-[#ec4926] text-black px-12 xl:px-24 py-24 min-h-screen flex-col">
        <div className="flex-1 flex items-center justify-center">
          <div className="max-w-4xl text-center">
            <h1 className="font-['Inter:Bold',sans-serif] font-bold text-[64px] xl:text-[72px] leading-tight mb-12">
              Hello, I'm Esmee.
            </h1>
            <p className="font-['Inter:Regular',sans-serif] text-[28px] xl:text-[32px] leading-relaxed">
              I'm a UX/UI designer passionate about creating engaging digital products by focusing on real user needs and thoughtful interaction.
            </p>
          </div>
        </div>
        <button 
          onClick={scrollToProjects}
          className="flex justify-center pb-16 cursor-pointer bg-transparent border-none"
          aria-label="Scroll to projects"
        >
          <ArrowDown size={48} className="text-black hover:opacity-80 transition-opacity" />
        </button>
      </div>
    </header>
  );
}