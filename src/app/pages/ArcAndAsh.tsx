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
    <div className="min-h-screen bg-[#fff6f2] flex flex-col overflow-x-hidden">
      {/* Navigation */}
      <Navigation isHomepage={false} isCaseStudy={true} onNavigate={onNavigate} />
      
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
          focusAreas={['E-Commerce UX', 'Visual Hierarchy', 'Responsive Design', 'Brand Systems']}
        />
        
        {/* Project Overview */}
        <TextSection heading="Project Overview">
          <p>Arc & Ash is a conceptual e-commerce website for a contemporary furniture brand inspired by Scandinavian design principles. The project explores how calm layouts, generous spacing, and material-led storytelling can create a premium yet accessible shopping experience.</p>
          <p>The website prioritises clarity, craftsmanship, and restraint—allowing products, materials, and photography to take centre stage.</p>
        </TextSection>
        
        {/* Project Background */}
        <TextSection heading="Project Background">
          <p>Arc & Ash combines clean architectural forms with natural materials such as oak, ash, and walnut. The brief was to design a digital experience that reflects the brand's values while supporting both relaxed browsing and confident purchasing.</p>
          <p>The project focuses on translating the feeling of a quiet, well-designed physical space into a digital environment.</p>
        </TextSection>
        
        {/* Problem & Solution */}
        <TextSection heading="Problem & Solution">
          <h4 className="font-['Inter:Bold',sans-serif] font-bold text-[18px] md:text-[20px] text-black mb-3">Problem</h4>
          <p className="mb-8">High-end furniture e-commerce sites often prioritise visual impact over usability, making it difficult for users to understand materials, craftsmanship, and product details—key factors in considered purchasing decisions. Overly dense layouts and aggressive sales patterns can undermine a sense of trust and calm.</p>
          
          <h4 className="font-['Inter:Bold',sans-serif] font-bold text-[18px] md:text-[20px] text-black mb-3">Solution</h4>
          <p>Arc & Ash uses a restrained, editorial approach to create a calm and considered shopping experience. Clear hierarchy, generous spacing, and material-led navigation allow users to browse naturally while still supporting quick, confident purchasing. Large imagery and focused product pages ensure craftsmanship and detail remain central throughout the journey.</p>
        </TextSection>
        
        {/* Core Experience */}
        <TextSection heading="Core Experience">
          <p>The core experience is designed to feel deliberate and unhurried. From the first interaction, users are welcomed into a calm brand world that prioritises clarity, space, and material-led storytelling.</p>
          <p>On desktop, the homepage introduces the Arc & Ash aesthetic through large imagery, restrained layouts, and a clear visual hierarchy that encourages relaxed exploration. On mobile, the experience translates seamlessly — maintaining the same sense of calm and balance while adapting navigation and spacing for smaller screens.</p>
          <p>Across both platforms, the experience avoids visual noise and sales pressure, allowing users to browse thoughtfully and engage with products at their own pace.</p>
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
          <p>Browsing is structured to support different user mindsets — whether someone is casually exploring or actively searching for a specific piece.</p>
          <p>Users can browse by item, room, or material, allowing them to move through the catalogue in a way that mirrors how they think about furnishing a space. Clean grids and clear filters reduce friction while maintaining a sense of calm.</p>
          <p>The discovery experience is designed to guide without overwhelming, keeping attention on the products rather than the interface.</p>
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
          <p>Product detail pages are designed to support confident decision-making for high-consideration purchases. Content is presented with clarity and restraint, allowing materials, finishes, and construction details to take focus.</p>
          <p>Large imagery, clear pricing, and structured information help build trust, while editorial framing reinforces the brand's emphasis on craftsmanship and quality.</p>
          <p>Material transparency plays a key role in the experience, helping users understand what each product is made from and why it matters.</p>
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
          <p>The visual system is grounded in Scandinavian minimalism, using neutral colour palettes, soft contrast, and generous white space. Typography is understated and editorial, reinforcing a sense of confidence and precision.</p>
          <p>A consistent grid system and reusable components ensure visual harmony across pages while supporting scalability. The interface is designed to feel timeless rather than trend-driven, aligning with the longevity of the products themselves.</p>
        </TextSection>
        
        {/* Accessibility & Usability Considerations */}
        <TextSection heading="Accessibility & Usability Considerations">
          <p>Accessibility is embedded into the foundation of the design. Readable type sizes, clear contrast, predictable navigation, and generous hit areas support comfortable use across devices.</p>
          <p>The calm visual approach also helps reduce cognitive load, ensuring the experience remains approachable and easy to navigate without sacrificing refinement.</p>
        </TextSection>
        
        {/* Outcome */}
        <TextSection heading="Outcome">
          <p>Arc & Ash demonstrates how a restrained, experience-led approach can elevate furniture e-commerce. By prioritising clarity, material storytelling, and thoughtful UX decisions, the concept balances aesthetic calm with functional shopping — showing how digital design can reflect brand values as clearly as the products themselves.</p>
        </TextSection>
      </main>
      
      {/* Footer */}
      <Footer onNavigate={onNavigate} isCaseStudy={true} isHomepage={false} />
    </div>
  );
}
