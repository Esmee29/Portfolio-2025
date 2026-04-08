import Navigation from '@/app/components/Navigation';
import Footer from '@/app/components/Footer';
import CaseStudyImage from '@/app/components/casestudy/CaseStudyImage';
import TextSection from '@/app/components/casestudy/TextSection';
import ProjectMeta from '@/app/components/casestudy/ProjectMeta';

interface ArcAndAshProps {
  onNavigate: (page: string) => void;
}

export default function ArcAndAsh({ onNavigate }: ArcAndAshProps) {
  return (
    <div className="min-h-screen bg-background flex flex-col overflow-x-hidden">
      {/* Navigation */}
      <Navigation isCaseStudy={true} onNavigate={onNavigate} />
      
      {/* Arc & Ash Content */}
      <main className="flex-1 w-full overflow-x-hidden">
        {/* Hero Image */}
        <CaseStudyImage
          variant="hero"
          title="Arc & Ash"
          subtitle="Premium furniture e-commerce website"
          images={[{ url: '/images/Arc-&-Ash.png', alt: 'Arc & Ash website hero' }]}
        />
        
        {/* Project Meta */}
        <ProjectMeta
          role="Product & UX Designer"
          platform="Web (Desktop & Mobile)"
          projectType="Concept"
          focusAreas={['E-Commerce UX', 'Information Hierarchy', 'Responsive Design', 'Brand Systems']}
        />
        
        {/* Project Overview */}
        <TextSection heading="Project Overview">
          <p>Arc & Ash is a conceptual e-commerce experience for a contemporary furniture brand inspired by Scandinavian design principles. The project explores how clarity, spacing, and material-led storytelling can support considered purchasing decisions.</p>
          <p>The design prioritises usability and trust, using a restrained visual approach to reduce friction while allowing products and materials to remain the focus.</p>
        </TextSection>
        
        {/* Project Background */}
        <TextSection heading="Project Background">
          <p>The brief was to design a digital experience that reflects the brand’s emphasis on craftsmanship, natural materials, and longevity, while supporting both exploratory browsing and confident purchasing.</p>
          <p>The project translates the feeling of a calm, well-designed physical space into a digital environment, where users can engage with products without distraction or pressure.</p>
        </TextSection>
        
        {/* Problem & Solution */}
        <TextSection heading="Problem & Solution">
          <h4 className="font-['Inter:Bold',sans-serif] font-bold text-[18px] md:text-[20px] text-black mb-3">Problem</h4>
          <p className="mb-8">Many high-end furniture websites prioritise visual impact over usability, making it difficult for users to understand materials, construction, and key product details. Dense layouts and aggressive sales patterns can disrupt trust and increase cognitive load.</p>
          
          <h4 className="font-['Inter:Bold',sans-serif] font-bold text-[18px] md:text-[20px] text-black mb-3">Solution</h4>
          <p>Arc & Ash uses a structured, editorial approach to create a calm and intuitive shopping experience. Clear hierarchy, generous spacing, and material-led navigation reduce friction, allowing users to browse naturally while supporting informed decision-making.</p>
        </TextSection>
        
        {/* Core Experience */}
        <TextSection heading="Core Experience">
          <p>The experience is designed to feel deliberate and unhurried, supporting both browsing and purchasing behaviours. Clear visual hierarchy and spacing guide users through content without overwhelming them.</p>
          <p>Responsive layouts ensure consistency across desktop and mobile, adapting navigation and interaction patterns while maintaining clarity and balance.</p>
        </TextSection>
        
        {/* Desktop and Mobile Views */}
        <CaseStudyImage
          variant="landscape-single"
          images={[
            { url: '/images/Home-Hero.png', alt: 'Desktop homepage experience' }
          ]}
        />
        
        <CaseStudyImage
  variant="portrait-single"
  images={[
    {
      url: '/images/Mobile-Hero.png',
      alt: 'Mobile homepage',
      orientation: 'portrait-snapshot',
    },
  ]}
/>

        
        {/* Browsing & Discovery */}
        <TextSection heading="Browsing & Discovery">
          <p>Browsing is structured to support different user intents — from casual exploration to targeted search.</p>
          <p>Users can navigate by item, room, or material, aligning the experience with real-world decision-making. Clean grids, clear filters, and structured layouts reduce friction while maintaining a calm browsing experience.</p>
        </TextSection>
        
        {/* Two Landscape Images */}
        <CaseStudyImage
          variant="landscape-single"
          images={[
            { url: '/images/Browse-By.png', alt: 'Browsing experience 1' }
          ]}
        />
        
        <CaseStudyImage
          variant="landscape-single"
          images={[
            { url: '/images/Product-Collection.png', alt: 'Browsing experience 2' }
          ]}
        />
        
        {/* Product Detail Experience */}
        <TextSection heading="Product Detail Experience">
          <p>Product pages are designed to support high-consideration decisions. Information is structured clearly, allowing users to understand materials, finishes, and construction without distraction.</p>
          <p>Large imagery, clear pricing, and transparent product details build trust, while editorial framing reinforces the brand’s focus on craftsmanship.</p>
          <p>Material transparency plays a key role, helping users understand what products are made from and why those choices matter.</p>
        </TextSection>
        
        {/* Three Landscape Images */}
        <CaseStudyImage
          variant="landscape-single"
          images={[
            { url: '/images/Featured-Product.png', alt: 'Product detail 1' }
          ]}
        />
        
        <CaseStudyImage
          variant="landscape-single"
          images={[
            { url: '/images/Product-Page.png', alt: 'Product detail 2' }
          ]}
        />
        
        <CaseStudyImage
          variant="landscape-single"
          images={[
            { url: '/images/Materials.png', alt: 'Product detail 3' }
          ]}
        />
        
        {/* Visual Identity & UI System */}
        <TextSection heading="Visual Identity & UI System">
          <p>The visual system is grounded in Scandinavian minimalism, using neutral tones, soft contrast, and generous white space to support readability and focus.</p>
          <p>A consistent grid and component-based system ensure scalability and visual consistency across pages. The interface is designed to feel timeless and structured, rather than trend-driven.</p>
        </TextSection>
        
        {/* Accessibility & Usability Considerations */}
        <TextSection heading="Accessibility & Usability Considerations">
          <p>Accessibility is integrated into the design through readable typography, clear contrast, predictable navigation, and generous interaction areas.</p>
          <p>The restrained visual approach reduces cognitive load, ensuring the experience remains intuitive and easy to navigate while maintaining a premium feel.</p>
        </TextSection>
        
        {/* Outcome */}
        <TextSection heading="Outcome">
          <p>Arc & Ash demonstrates how a considered UX approach can elevate e-commerce for high-value products. By combining clear structure, material storytelling, and accessibility, the experience supports confident decision-making while maintaining a calm, premium aesthetic.</p>
        </TextSection>
      </main>
      
      {/* Footer */}
      <Footer onNavigate={onNavigate} isCaseStudy={true} isHomepage={false} />
    </div>
  );
}
