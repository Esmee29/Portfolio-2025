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
    <div className="min-h-screen bg-[#fff6f2] flex flex-col overflow-x-hidden">
      <Navigation isHomepage={false} isCaseStudy={true} onNavigate={onNavigate} />

      <main className="flex-1 w-full overflow-x-hidden">
        {/* Hero */}
        <CaseStudyImage
          variant="hero"
          title="Parenting Pod"
          subtitle="Podcast & meditation app for parents"
          images={[
            {
              url: '/images/Parenting-Pod.png',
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
            Parenting Pod is a conceptual mobile app designed to support the
            mental health and wellbeing of parents with young children. It brings
            together parenting podcasts, calming sleep sounds, and guided
            meditations — alongside a dedicated children’s section — to support
            rest, calm, and emotional wellbeing day and night.
          </p>
          <p>
            Designed with an accessibility-first mindset, Parenting Pod creates a
            calm, supportive experience for parents whenever they need it most.
          </p>
        </TextSection>

        {/* Background */}
        <TextSection heading="Project Background">
          <p>
            This project was developed as a conceptual sub-brand experience for
            Nespresso, exploring how an established lifestyle brand could extend
            into mental health and wellbeing.
          </p>
          <p>
            Parents of young children often experience disrupted sleep, high
            stress, and limited time for self-care. Parenting Pod explores how
            audio-first digital experiences can support parents in short,
            flexible moments throughout the day and night.
          </p>
        </TextSection>

        {/* Problem & Solution */}
        <TextSection heading="Problem & Solution">
          <h4 className="font-bold mb-3">Problem</h4>
          <p className="mb-6">
            Parents face ongoing emotional strain, fatigue, and a lack of quiet
            personal time. Existing wellbeing apps often focus on either adults
            or children, making it difficult to quickly find appropriate
            content — particularly during night-time use.
          </p>

          <h4 className="font-bold mb-3">Solution</h4>
          <p>
            Parenting Pod provides a calm, audio-first platform that supports
            parents and children together. Content is clearly structured,
            accessible with minimal effort, and designed to reduce cognitive
            load during moments of stress or exhaustion.
          </p>
        </TextSection>

        {/* Core Experience */}
        <TextSection heading="Core Experience">
          <p>
            The core experience prioritises simplicity, reassurance, and ease of
            use. From the first interaction, parents are supported through calm
            visual language and low-effort navigation.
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
                'A separate space for children’s stories, sleep sounds, and calming meditations.',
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
            Early design explorations focused on warmth and atmosphere, including
            an initial night theme. Evaluation highlighted accessibility issues,
            particularly around contrast and legibility in low-light
            environments.
          </p>
          <p>
            The interface was refined using WCAG contrast guidelines, improving
            hierarchy, colour usage, and interaction clarity while preserving a
            calm, emotionally supportive tone.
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
            Parenting Pod was designed as a conceptual sub-brand of Nespresso,
            extending associations with comfort, routine, and quiet moments.
          </p>
          <p>
            Rounded typography, soft colour transitions, and gentle contrast
            support readability while maintaining emotional warmth.
          </p>
        </TextSection>

        {/* Outcome */}
        <TextSection heading="Outcome">
          <p>
            Parenting Pod demonstrates how accessibility-led UX and clear content
            separation can support mental wellbeing in everyday family life. By
            treating accessibility as essential, the experience becomes calmer,
            more inclusive, and easier to use when parents need it most.
          </p>
        </TextSection>
      </main>

      <Footer onNavigate={onNavigate} isCaseStudy={true} isHomepage={false} />
    </div>
  );
}
