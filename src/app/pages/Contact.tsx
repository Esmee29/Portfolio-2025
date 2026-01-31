import Navigation from '@/app/components/Navigation';
import Footer from '@/app/components/Footer';

interface ContactProps {
  onNavigate: (page: string) => void;
}

export default function Contact({ onNavigate }: ContactProps) {
  return (
    <div className="min-h-screen bg-[#fff6f2] flex flex-col">
      {/* Navigation */}
      <Navigation isHomepage={false} onNavigate={onNavigate} />
      
      {/* Contact Content */}
      <main className="flex-1 w-full max-w-4xl mx-auto px-6 md:px-12 py-12 md:py-16">
        <h1 className="font-['Inter:Bold',sans-serif] font-bold text-[32px] md:text-[40px] lg:text-[48px] text-black mb-8 md:mb-12">
          Contact
        </h1>
        
        <div className="space-y-12">
          <p className="text-[18px] md:text-[20px] text-gray-800 leading-relaxed">
            I'd love to hear from you — whether it's about a role, a project, or just a conversation about design.
          </p>
          
          <div>
            <h2 className="font-['Inter:Bold',sans-serif] font-bold text-[32px] md:text-[40px] text-black mb-8">
              Get in touch
            </h2>
            
            <div className="space-y-6">
              {/* Email */}
              <div>
                <h3 className="font-['Inter:Bold',sans-serif] font-bold text-[20px] md:text-[24px] text-black mb-2">
                  Email
                </h3>
                <a 
  href="mailto:esmeefulcherdesign@gmail.com?subject=Portfolio%20Enquiry%20%E2%80%94%20Esmee"
  aria-label="Email Esmee Fulcher"
  className="text-[18px] md:text-[20px] text-[#ec4926] hover:underline"
>
  esmeefulcherdesign@gmail.com
</a>


              </div>
              
              {/* LinkedIn */}
              <div>
                <h3 className="font-['Inter:Bold',sans-serif] font-bold text-[20px] md:text-[24px] text-black mb-2">
                  LinkedIn
                </h3>
                <a 
                  href="https://www.linkedin.com/in/esmee-fulcher-261b3321a/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[18px] md:text-[20px] text-[#ec4926] hover:underline transition-all"
                >
                  linkedin.com/in/esmee-fulcher
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>
      
      {/* Footer */}
      <Footer onNavigate={onNavigate} isCaseStudy={false} isHomepage={false} />
    </div>
  );
}
