import Navigation from '@/app/components/Navigation';
import Footer from '@/app/components/Footer';
import CaseStudyHero from '@/app/components/casestudy/CaseStudyHero';
import TextSection from '@/app/components/casestudy/TextSection';
import ProjectMeta from '@/app/components/casestudy/ProjectMeta';
import ProjectDetails from '@/app/components/casestudy/ProjectDetails';
import ImageStack from '@/app/components/casestudy/ImageStack';
import BeforeAfter from '@/app/components/casestudy/BeforeAfter';
import FeaturesWithImages from '@/app/components/casestudy/FeaturesWithImages';

interface SupersonicProps {
  onNavigate: (page: string) => void;
}

export default function Supersonic({ onNavigate }: SupersonicProps) {
  return (
    <div className="min-h-screen bg-[#fff6f2] flex flex-col overflow-x-hidden">
      {/* Navigation */}
      <Navigation isHomepage={false} isCaseStudy={true} onNavigate={onNavigate} />
      
      {/* Supersonic Content */}
      <main className="flex-1 w-full overflow-x-hidden">
        {/* Hero Image */}
        <CaseStudyHero
          title="Supersonic"
          subtitle="Mobile ticketing & events app"
          imageUrl="/images/Supersonic.jpg"
        />
        
        {/* Project Meta */}
        <ProjectMeta
          role="Product & UX Designer"
          platform="Mobile"
          projectType="Concept"
          focusAreas={['Discovery', 'Accessibility', 'WCAG', 'Brand Experience']}
        />
        
        {/* Project Overview */}
        <TextSection heading="Project Overview">
          <p>Supersonic is a conceptual mobile app designed to help music fans discover live events and secure tickets before they miss out. The app combines personalised recommendations, real-time ticket alerts, and exclusive ticket draws to make attending live music more timely, accessible, and exciting.</p>
        </TextSection>
        
        {/* Project Background */}
        <TextSection heading="Background">
          <p>The project was inspired by the hip-hop lyric:</p>
          <p><em>"Cause this jam is just movin' the crowd<br />is steady groovin' to a supersonic pace."</em></p>
          <p>The ideas of <strong>crowd</strong>, <strong>movement</strong>, and <strong>supersonic pace</strong> informed a fast, music-led experience that mirrors the energy and momentum of live events. Supersonic explores how speed, anticipation, and discovery can be translated into a digital product.</p>
        </TextSection>
        
        {/* Problem & Solution */}
        <TextSection heading="Problem & Solution">
          <h4 className="font-['Inter:Bold',sans-serif] font-bold text-[18px] md:text-[20px] text-black mb-3">Problem</h4>
          <p className="mb-8">Music fans often miss out on concerts due to late ticket notifications, fragmented discovery tools, and complex ticketing journeys. Events are frequently discovered after tickets have sold out or prices have increased, creating frustration and limiting access to experiences users care about.</p>
          
          <h4 className="font-['Inter:Bold',sans-serif] font-bold text-[18px] md:text-[20px] text-black mb-3">Solution</h4>
          <p>Supersonic streamlines the journey from discovery to attendance. Users can follow artists and genres, connect streaming platforms for personalised recommendations, and receive real-time alerts for ticket releases and limited drops — reducing friction while maintaining the excitement of live music.</p>
        </TextSection>
        
        {/* Core Experience */}
        <TextSection heading="Core Experience">
          <p>Supersonic supports users through three key moments:</p>
          <ul>
            <li>Discovering live events they'll love</li>
            <li>Staying informed about ticket availability</li>
            <li>Accessing and managing tickets seamlessly</li>
          </ul>
          <p>The experience is designed to feel fast, responsive, and in sync with live music culture.</p>
        </TextSection>
        
        {/* Three Stacked Images */}
        <ImageStack
          images={[
            { url: '/images/Tonight.png', alt: 'Core experience screen 1' },
            { url: '/images/Events.png', alt: 'Core experience screen 2' },
            { url: '/images/Wallet.jpg', alt: 'Core experience screen 3' }
          ]}
        />
        
        {/* Design Evaluation & Iteration */}
        <TextSection heading="Design Evaluation & Iteration">
          <p>Early design explorations prioritised atmosphere, motion, and bold visual expression. A later evaluation highlighted accessibility and clarity issues — particularly around contrast, hierarchy, and legibility in low-light environments.</p>
          <p>The design was iterated using a WCAG-informed approach, resulting in:</p>
          <ul>
            <li>Improved colour contrast across dark UI surfaces</li>
            <li>Clearer typographic hierarchy for event and ticket details</li>
            <li>More defined interaction states and calls to action</li>
            <li>Reduced reliance on motion to communicate priority information</li>
          </ul>
          <p>These refinements improve usability while preserving the energy and character of the brand.</p>
        </TextSection>
        
        {/* Before and After Images */}
        <BeforeAfter
          beforeImage="/images/old.png"
          afterImage="/images/Home.jpg"
          beforeLabel="Before — Early Concept"
          afterLabel="After — Iterated Design"
        />
        
        {/* Features with Images */}
        <FeaturesWithImages
          features={[
            {
              title: 'Supersonic Boom Alerts',
              description: 'Countdown notifications for ticket releases and high-demand drops.'
            },
            {
              title: 'Personalised Recommendations',
              description: 'Event suggestions based on listening habits and followed artists.'
            },
            {
              title: 'Ticket Draws',
              description: 'Timed draws and artist-led giveaways, currently being refined with a focus on clarity and accessibility.'
            },
            {
              title: 'Immersive Dark UI',
              description: 'A nightlife-inspired interface influenced by live venues and stage lighting.'
            }
          ]}
          images={[
            { url: '/images/Draw.png', alt: 'Feature screen 1' },
            { url: '/images/Ticket.png', alt: 'Feature screen 2' }
          ]}
        />
        
        {/* Brand & Accessibility */}
        <TextSection heading="Brand & Accessibility">
          <p>Accessibility was treated as a core part of the brand experience rather than a compromise. By refining contrast, structure, and interaction clarity, Supersonic maintains a bold, music-led identity while becoming more inclusive and usable in real-world contexts such as venues, night-time use, and fast-paced environments.</p>
        </TextSection>
        
        {/* Outcome */}
        <TextSection heading="Outcome">
          <p>Supersonic brings together real-time alerts, personalised discovery, and seamless ticket access to reduce friction across the live event journey. Countdown-based Supersonic Boom Alerts support fast decision-making, while tailored recommendations help users find relevant events with minimal effort.</p>
          <p>Ticket draws introduce moments of playfulness, and digital wallet tickets with QR codes streamline venue entry. Together, these features demonstrate a user-centred approach to designing high-energy, time-sensitive experiences that balance excitement with clarity and accessibility.</p>
        </TextSection>
      </main>
      
      {/* Footer */}
      <Footer onNavigate={onNavigate} isCaseStudy={true} isHomepage={false} />
    </div>
  );
}
