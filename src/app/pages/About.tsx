import Navigation from '@/app/components/Navigation';
import Footer from '@/app/components/Footer';

interface AboutProps {
  onNavigate: (page: string) => void;
}

export default function About({ onNavigate }: AboutProps) {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Navigation */}
      <Navigation onNavigate={onNavigate} />
      
      {/* About Content */}
      <main className="flex-1 w-full max-w-4xl mx-auto px-6 md:px-12 py-12 md:py-16">
        <h1 className="font-bold text-[32px] md:text-[40px] lg:text-[48px] text-text-primary mb-8 md:mb-12 tracking-tight">
          About
        </h1>
        
        <div className="space-y-6 text-[18px] md:text-[20px] text-text-secondary leading-relaxed">
          <p>
            I’m Esmee, a UX/UI designer focused on creating digital products that are clear, intuitive, and genuinely useful. I’m particularly interested in how thoughtful design can reduce complexity and improve everyday experiences.
          </p>
          
          <p>
            IWith a background in graphic design, I bring a strong understanding of layout, typography, and visual hierarchy into my UX work. I combine this with a user-centred approach, designing interfaces that balance clarity, usability, and visual quality.
          </p>
          
          <p>
            I enjoy working across the full design process — from exploring ideas and mapping user journeys through to developing high-fidelity UI and design systems. I take a structured, iterative approach, using feedback to refine and improve outcomes.
          </p>
          
          <p>
           Accessibility is a key part of my work. I consider contrast, readability, and WCAG-informed decisions throughout the design process, aiming to create inclusive experiences that work in real-world contexts.
          </p>
          <p>I’m a curious and motivated designer who enjoys collaboration and continuous learning. I’m currently seeking opportunities to grow as a UX/UI designer and contribute to thoughtful, user-centred products.</p>
        </div>
      </main>
      
      {/* Footer */}
      <Footer onNavigate={onNavigate} isCaseStudy={false} isHomepage={false} />
    </div>
  );
}
