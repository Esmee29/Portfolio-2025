import Navigation from '@/app/components/Navigation';
import Footer from '@/app/components/Footer';

interface AboutProps {
  onNavigate: (page: string) => void;
}

export default function About({ onNavigate }: AboutProps) {
  return (
    <div className="min-h-screen bg-[#fff6f2] flex flex-col">
      {/* Navigation */}
      <Navigation isHomepage={false} onNavigate={onNavigate} />
      
      {/* About Content */}
      <main className="flex-1 w-full max-w-4xl mx-auto px-6 md:px-12 py-12 md:py-16">
        <h1 className="font-['Inter:Bold',sans-serif] font-bold text-[32px] md:text-[40px] lg:text-[48px] text-black mb-8 md:mb-12">
          About
        </h1>
        
        <div className="space-y-6 text-[18px] md:text-[20px] text-gray-800 leading-relaxed">
          <p>
            I'm Esmee, a UX/UI designer who enjoys creating digital products that feel thoughtful, clear, and genuinely helpful. I'm passionate about designing experiences that focus on real user needs and meaningful interactions.
          </p>
          
          <p>
            I come from a graphic design background, which shapes how I approach UX and UI. I care deeply about layout, typography, and visual balance, but I always design with the user in mind. I enjoy working across the full design process — from early ideas and exploration through to refined interfaces and design systems.
          </p>
          
          <p>
            Accessibility is an important part of my work. I actively consider contrast, readability, and WCAG-informed decisions, and I'm comfortable revisiting and improving designs when usability issues arise. I see accessibility not as a limitation, but as a way to create better experiences for everyone.
          </p>
          
          <p>
            I'm a curious, motivated designer who enjoys collaboration and learning from feedback. I'm currently looking for opportunities to grow as a UX/UI designer, develop my skills further, and contribute to meaningful, user-centred products.
          </p>
        </div>
      </main>
      
      {/* Footer */}
      <Footer onNavigate={onNavigate} isCaseStudy={false} isHomepage={false} />
    </div>
  );
}
