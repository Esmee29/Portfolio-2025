import Navigation from '@/app/components/Navigation';
import Footer from '@/app/components/Footer';
import CaseStudyHero from '@/app/components/casestudy/CaseStudyHero';
import TextSection from '@/app/components/casestudy/TextSection';
import ProjectMeta from '@/app/components/casestudy/ProjectMeta';
import TwoImages from '@/app/components/casestudy/TwoImages';
import KeyFeatures from '@/app/components/casestudy/KeyFeatures';
import ImageStack from '@/app/components/casestudy/ImageStack';
import BeforeAfter from '@/app/components/casestudy/BeforeAfter';

interface ParentingPodProps {
  onNavigate: (page: string) => void;
}

export default function ParentingPod({ onNavigate }: ParentingPodProps) {
  return (
    <div className="min-h-screen bg-[#fff6f2] flex flex-col">
      {/* Navigation */}
      <Navigation isHomepage={false} isCaseStudy={true} onNavigate={onNavigate} />
      
      {/* Parenting Pod Content */}
      <main className="flex-1 w-full">
        {/* Hero Image */}
        <CaseStudyHero
          title="Parenting Pod"
          subtitle="Podcast & meditation app for parents"
          imageUrl="/images/Parenting-Pod.png"
        />
        
        {/* Project Meta */}
        <ProjectMeta
          role="Product & UX Designer"
          platform="Mobile"
          projectType="Concept"
          focusAreas={['Wellbeing', 'Accessibility', 'WCAG', 'Audio UX', 'Inclusive Design']}
        />
        
        {/* Project Overview */}
        <TextSection heading="Project Overview">
          <p>Parenting Pod is a conceptual mobile app designed to support the mental health and wellbeing of parents with young children. It brings together parenting podcasts, calming sleep sounds, and guided meditations — alongside a dedicated children's section — to support rest, calm, and emotional wellbeing day and night.</p>
          <p>Designed with an accessibility-first mindset, Parenting Pod creates a calm, supportive experience for parents whenever they need it most.</p>
        </TextSection>
        
        {/* Project Background */}
        <TextSection heading="Project Background">
          <p>This project was developed as a conceptual sub-brand experience for Nespresso, exploring how an established lifestyle brand could extend into mental health and wellbeing. The brief focused on responding to a real-world challenge — parental mental health — while maintaining brand alignment and a premium, calming tone.</p>
          <p>Parents of young children often experience disrupted sleep, high stress, and limited time for self-care. Parenting Pod explores how audio-based digital experiences can support parents in short, flexible moments throughout the day and night.</p>
        </TextSection>
        
        {/* Problem & Solution */}
        <TextSection heading="Problem & Solution">
          <h4 className="font-['Inter:Bold',sans-serif] font-bold text-[18px] md:text-[20px] text-black mb-3">The Problem</h4>
          <p className="mb-8">Parents of young children face ongoing mental and emotional strain, particularly around sleep disruption, fatigue, and a lack of quiet personal time. Existing wellbeing apps often focus on either adults or children, making it difficult to quickly find appropriate content — especially during night-time use or moments of stress.</p>
          <p className="mb-8">Poor contrast, dense layouts, and unclear navigation can further increase cognitive load when parents are already tired or overwhelmed.</p>
          
          <h4 className="font-['Inter:Bold',sans-serif] font-bold text-[18px] md:text-[20px] text-black mb-3">The Solution</h4>
          <p>Parenting Pod provides a calm, audio-first platform that supports both parents and children in one place. Content is clearly structured, easy to access, and designed for low-effort use — whether during night feeds, bedtime routines, or brief moments of calm during the day.</p>
          <p>By separating parent and child content and prioritising accessibility, the app reduces friction while maintaining warmth and emotional reassurance.</p>
        </TextSection>
        
        {/* Core Experience */}
        <TextSection heading="Core Experience">
          <p>The core experience focuses on simplicity, reassurance, and ease of use during moments of fatigue or emotional stress.</p>
          <p>Key moments in the user journey include:</p>
          <ul>
            <li>Opening the app to a calm, time-aware home screen</li>
            <li>Quickly accessing content for sleep, relaxation, or parenting support</li>
            <li>Switching seamlessly between parent-focused and child-focused content</li>
            <li>Listening hands-free through a distraction-free "Now Playing" screen</li>
          </ul>
          <p>The experience is designed to minimise decision-making and support parents in moments when attention and energy are limited.</p>
        </TextSection>
        
        {/* Two Images for Core Experience */}
        <TwoImages
          images={[
            { url: '/images/Homescreen.png', alt: 'Core experience screen 1' },
            { url: '/images/Now-Playing.png', alt: 'Core experience screen 2' }
          ]}
        />
        
        {/* Key Features */}
        <KeyFeatures
          features={[
            {
              title: 'Audio-First Experience',
              description: 'Podcasts, soundscapes, and guided meditations designed for hands-free, low-effort use.'
            },
            {
              title: 'Dedicated Children Section',
              description: 'A separate space for children\'s stories, sleep sounds, and calming meditations — removing this content from parent-focused areas to reduce clutter and confusion.'
            },
            {
              title: 'Adaptive Day & Night Mode',
              description: 'Automatically adjusts colour, contrast, and brightness based on the time of day, with a manual override for user preference.'
            },
            {
              title: 'Clear Navigation Structure',
              description: 'Distinct sections for Sounds, Meditate, Podcasts, and Children content, allowing parents to quickly find what they need.'
            },
            {
              title: 'Now Playing Screen',
              description: 'A focused listening experience with minimal distractions and clear playback controls.'
            }
          ]}
        />
        
        {/* Four Feature Images in Grid */}
        <ImageStack
          images={[
            { url: '/images/Sounds.png', alt: 'Feature screen 1' },
            { url: '/images/Mediate.png', alt: 'Feature screen 2' },
            { url: '/images/Podcasts.png', alt: 'Feature screen 3' },
            { url: '/images/Children.png', alt: 'Feature screen 4' }
          ]}
        />
        
        {/* Design Evaluation & Iteration */}
        <TextSection heading="Design Evaluation & Iteration">
          <h4 className="font-['Inter:Bold',sans-serif] font-bold text-[18px] md:text-[20px] text-black mb-3">Accessibility-Led Improvements</h4>
          <p className="mb-8">Early design explorations prioritised warmth and atmosphere and included both day and night themes. However, usability testing and review highlighted accessibility issues — particularly during night-time use. Low contrast, visual density, and brightness levels increased cognitive load in low-light environments.</p>
          <p className="mb-8">The interface was evaluated against WCAG contrast guidelines, leading to targeted refinements across colour usage, typographic hierarchy, and interaction states.</p>
          
          <h4 className="font-['Inter:Bold',sans-serif] font-bold text-[18px] md:text-[20px] text-black mb-3">Adaptive Day & Night Mode</h4>
          <p className="mb-8">The redesigned experience retains the original intent of an adaptive day and night interface, while improving accessibility and readability. The UI now transitions between lighter daytime tones and darker, low-glare night colours that reduce eye strain while maintaining clarity and emotional warmth.</p>
          <p>These changes ensure Parenting Pod feels calm, welcoming, and usable — whether accessed during the morning routine or in the middle of the night.</p>
        </TextSection>
        
        {/* Before and After Images */}
        <BeforeAfter
          beforeImage="/images/Night-Home.png"
          afterImage="/images/Homescreen-Night.png"
          beforeLabel="Before — Early Night Mode (Low Contrast)"
          afterLabel="After — WCAG-Informed Night Mode"
        />
        
        {/* Branding & Visual Identity */}
        <TextSection heading="Branding & Visual Identity">
          <p>Parenting Pod was designed as a conceptual sub-brand of Nespresso, extending the brand's association with comfort, routine, and quiet moments. Warm, calming colour palettes are used during the day, transitioning to darker, softer tones at night.</p>
          <p>Nunito was chosen for its rounded, friendly letterforms, supporting readability and approachability. The visual system prioritises softness, balance, and emotional warmth — reflecting both the needs of parents and the presence of children within the app.</p>
        </TextSection>
        
        {/* Outcome */}
        <TextSection heading="Outcome">
          <p>Parenting Pod demonstrates how thoughtful UX, accessibility-led design, and clear content structure can come together to support mental wellbeing in everyday family life. By treating accessibility as a core design requirement rather than an afterthought, the experience becomes more inclusive, usable, and emotionally supportive.</p>
        </TextSection>
      </main>
      
      {/* Footer */}
      <Footer onNavigate={onNavigate} />
    </div>
  );
}
