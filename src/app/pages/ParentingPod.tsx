import Navigation from '@/app/components/Navigation';
import Footer from '@/app/components/Footer';
import CaseStudyImage from '@/app/components/casestudy/CaseStudyImage';
import TextSection from '@/app/components/casestudy/TextSection';
import ProjectMeta from '@/app/components/casestudy/ProjectMeta';
import KeyFeatures from '@/app/components/casestudy/KeyFeatures';

interface ParentingPodProps {
  onNavigate: (page: string) => void;
}

export default function ParentingPod({ onNavigate }: ParentingPodProps) {
  return (
    <div className="min-h-screen bg-background flex flex-col overflow-x-hidden">
      <Navigation isCaseStudy={true} onNavigate={onNavigate} />

      <main className="flex-1 w-full overflow-x-hidden">
        {/* Hero */}
        <CaseStudyImage
          variant="hero"
          title="Parenting Pod"
          subtitle="Podcast & meditation app for parents"
          images={[
            {
              url: '/images/Pod-Hero.png',
              alt: 'Parenting Pod mobile app hero',
            },
          ]}
        />

        {/* Project Meta */}
        <ProjectMeta
          role="Product & UX Designer"
          platform="Mobile"
          projectType="Concept"
          focusAreas={[
            'Wellbeing',
            'Accessibility',
            'WCAG',
            'Audio UX',
            'Inclusive Design',
          ]}
        />

        {/* Overview */}
        <TextSection heading="Project Overview">
          <p>
            Parenting Pod is a conceptual mobile app designed to support the mental health and wellbeing of parents with young children. The experience combines podcasts, sleep sounds, and guided meditations within a calm, audio-first interface designed for use in short, low-attention moments.

An accessibility-first approach ensures the product remains usable, reassuring, and easy to navigate across different times of day.
          </p>
          <p>
            Parenting Pod is a conceptual mobile app designed to support the mental health and wellbeing of parents with young children. The experience combines podcasts, sleep sounds, and guided meditations within a calm, audio-first interface designed for use in short, low-attention moments.
          </p>
        </TextSection>

        {/* Background */}
        <TextSection heading="Project Background">
          <p>
            An accessibility-first approach ensures the product remains usable, reassuring, and easy to navigate across different times of day.
          </p>
          <p>
            This project explores how a lifestyle brand could extend into digital wellbeing through a conceptual sub-brand for Nespresso.
          </p>
        </TextSection>

        {/* Problem & Solution */}
        <TextSection heading="Problem & Solution">
          <h4 className="font-bold mb-3">Problem</h4>
          <p className="mb-6">
            Parents often experience fatigue, stress, and limited personal time. Existing wellbeing apps are fragmented, separating adult and children’s content and making it difficult to quickly find relevant support — especially during night-time use.
          </p>

          <h4 className="font-bold mb-3">Solution</h4>
          <p>
            Parents often experience fatigue, stress, and limited personal time. Existing wellbeing apps are fragmented, separating adult and children’s content and making it difficult to quickly find relevant support — especially during night-time use.
          </p>
        </TextSection>
<TextSection heading="Approach">
          <p>
            The design process focused on understanding parent behaviours in low-energy, high-pressure contexts. Key journeys were mapped around night-time use, quick access, and hands-free interaction.</p>
          <p>Wireframes were used to test navigation structure, content grouping, and hierarchy before developing high-fidelity UI.</p>
          <p className="mt-4 font-medium">Design decisions prioritised:</p>
          <ul className="list-disc list-inside ml-4">
            <li>Low cognitive load</li>
            <li>Minimal interaction steps</li>
            <li>Clear, predictable navigation</li>
            <li>Accessibility in low-light environments</li>
          </ul>
        </TextSection>
        {/* Core Experience */}
        <TextSection heading="Core Experience">
          <p>
            The experience is designed to feel calm, supportive, and effortless. Users can quickly access relevant content through clear categorisation and simple navigation, with audio-led interactions reducing the need for prolonged screen use.
          </p>
        </TextSection>

        <CaseStudyImage
          variant="portrait-group"
          images={[
            {
              url: '/images/Homescreen.png',
              alt: 'Calm home screen',
            },
            {
              url: '/images/Now-Playing-screen.png',
              alt: 'Now playing screen',
            },
          ]}
        />

        {/* Key Features */}
        <KeyFeatures
          features={[
            {
              title: 'Audio-First Experience',
              description:
                'Podcasts, soundscapes, and meditations designed for hands-free use.',
            },
            {
              title: 'Dedicated Children Section',
              description:
                'Separate space for children’s stories, sleep sounds, and calming content.',
            },
            {
              title: 'Adaptive Day & Night Mode',
              description:
                'Automatically adjusts contrast and brightness based on time of day.',
            },
            {
              title: 'Clear Navigation Structure',
              description:
                'Distinct sections for Sounds, Meditate, Podcasts, and Children.',
            },
          ]}
        />

        <CaseStudyImage
          variant="portrait-group"
          images={[
            {
              url: '/images/Sounds.png',
              alt: 'Sounds screen',
            },
            {
              url: '/images/Mediate.png',
              alt: 'Meditation screen',
            },
            {
              url: '/images/Podcasts.png',
              alt: 'Podcasts screen',
            },
            {
              url: '/images/Children.png',
              alt: 'Children section',
            },
          ]}
        />

        {/* Design Evaluation & Iteration */}
        <TextSection heading="Design Evaluation & Iteration">
          <p>
            Early explorations focused on warmth and atmosphere but revealed issues with contrast and legibility in low-light environments.
          </p>
          <p>
            The interface was refined using WCAG-informed improvements, increasing contrast, strengthening hierarchy, and improving clarity while maintaining a calm, emotionally supportive tone.
          </p>
        </TextSection>

        <CaseStudyImage
          variant="before-after"
          images={[
            {
              url: '/images/Night-Home.png',
              alt: 'Before night mode',
              label: 'Before — Early Night Mode',
            },
            {
              url: '/images/Homescreen-Night.png',
              alt: 'After night mode',
              label: 'After — WCAG-Informed Night Mode',
            },
          ]}
        />

        {/* Branding */}
        <TextSection heading="Branding & Visual Identity">
          <p>
            Parenting Pod was designed as a conceptual sub-brand of Nespresso, extending its associations with comfort, routine, and quiet moments into a digital wellbeing experience.
          </p>
          <p>
            The visual identity uses rounded typography, soft colour transitions, and controlled contrast to create a calm, supportive tone. These decisions balance emotional warmth with accessibility, ensuring content remains clear and readable in both day and night contexts
          </p>
        </TextSection>

        {/* Outcome */}
        <TextSection heading="Outcome">
          <p>
            The visual identity uses rounded typography, soft colour transitions, and controlled contrast to create a calm, supportive tone. These decisions balance emotional warmth with accessibility, ensuring content remains clear and readable in both day and night contexts
          </p>
          <p>Parenting Pod demonstrates how accessibility-led UX and thoughtful content structure can support mental wellbeing in everyday family life. By reducing cognitive load, simplifying navigation, and prioritising clarity, the experience enables parents to engage with content quickly and with minimal effort.</p>
        </TextSection>
      </main>

      <Footer onNavigate={onNavigate} isCaseStudy={true} isHomepage={false} />
    </div>
  );
}
