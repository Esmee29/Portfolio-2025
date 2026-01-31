import Navigation from '@/app/components/Navigation';
import Footer from '@/app/components/Footer';
import CaseStudyImage from '@/app/components/casestudy/CaseStudyImage';
import TextSection from '@/app/components/casestudy/TextSection';
import ProjectMeta from '@/app/components/casestudy/ProjectMeta';
import KeyFeatures from '@/app/components/casestudy/KeyFeatures';

interface SupersonicProps {
  onNavigate: (page: string) => void;
}

export default function Supersonic({ onNavigate }: SupersonicProps) {
  return (
    <div className="min-h-screen bg-[#fff6f2] flex flex-col overflow-x-hidden">
      <Navigation isHomepage={false} isCaseStudy={true} onNavigate={onNavigate} />

      <main className="flex-1 w-full overflow-x-hidden">
        {/* Hero */}
        <CaseStudyImage
          variant="hero"
          title="Supersonic"
          subtitle="Mobile ticketing & events app"
          images={[
            {
              url: '/images/Supersonic.jpg',
              alt: 'Supersonic mobile app hero',
            },
          ]}
        />

        {/* Project Meta */}
        <ProjectMeta
          role="Product & UX Designer"
          platform="Mobile"
          projectType="Concept"
          focusAreas={['Discovery', 'Accessibility', 'WCAG', 'Brand Experience']}
        />

        {/* Overview */}
        <TextSection heading="Project Overview">
          <p>
            Supersonic is a conceptual mobile app designed to help music fans
            discover live events and secure tickets before they miss out. The
            app combines personalised recommendations, real-time ticket alerts,
            and exclusive ticket draws to make attending live music more timely,
            accessible, and exciting.
          </p>
        </TextSection>

        {/* Background */}
        <TextSection heading="Background">
          <p>The project was inspired by the hip-hop lyric:</p>
          <p>
            <em>
              "Cause this jam is just movin' the crowd
              <br />
              is steady groovin' to a supersonic pace."
            </em>
          </p>
          <p>
            The ideas of <strong>crowd</strong>, <strong>movement</strong>, and{' '}
            <strong>supersonic pace</strong> informed a fast, music-led
            experience that mirrors the energy and momentum of live events.
          </p>
        </TextSection>

        {/* Problem & Solution */}
        <TextSection heading="Problem & Solution">
          <h4 className="font-bold mb-3">Problem</h4>
          <p className="mb-8">
            Music fans often miss out on concerts due to late ticket
            notifications, fragmented discovery tools, and complex ticketing
            journeys.
          </p>

          <h4 className="font-bold mb-3">Solution</h4>
          <p>
            Supersonic streamlines the journey from discovery to attendance.
            Users can follow artists, receive real-time alerts, and access
            tickets quickly — reducing friction while maintaining excitement.
          </p>
        </TextSection>

        {/* Core Experience */}
        <TextSection heading="Core Experience">
          <p>
            Supersonic supports users through key moments of discovery and
            action. The experience is designed to feel fast, responsive, and in
            sync with live music culture.
          </p>
        </TextSection>

        <CaseStudyImage
          variant="portrait-group"
          images={[
            {
              url: '/images/Tonight.png',
              alt: 'Tonight screen',
            },
            {
              url: '/images/Wallet.png',
              alt: 'Ticket Wallet',
            },
          ]}
        />

        {/* Design Evaluation & Iteration */}
        <TextSection heading="Design Evaluation & Iteration">
          <p>
            Early designs prioritised atmosphere and motion. Evaluation revealed
            accessibility and clarity issues — particularly around contrast and
            hierarchy in low-light environments.
          </p>
          <p>
            Iterations were guided by WCAG principles, improving contrast,
            typographic hierarchy, and interaction clarity while preserving the
            brand’s energy.
          </p>
        </TextSection>

        <CaseStudyImage
          variant="before-after"
          images={[
            {
              url: '/images/old.png',
              alt: 'Before design',
              label: 'Before',
            },
            {
              url: '/images/Home.jpg',
              alt: 'After design',
              label: 'After',
            },
          ]}
        />

        {/* Key Features */}
        <KeyFeatures
          features={[
            {
              title: 'Event Discovery',
              description:
                'A fast, personalised feed highlighting relevant live events.',
            },
            {
              title: 'Ticket Draws',
              description:
                'Timed draws and artist-led giveaways that add playfulness to the experience.',
            },
            {
              title: 'Digital Tickets & Wallet',
              description:
                'Stored tickets with QR codes for quick, contactless venue entry.',
            },
          ]}
        />

        <CaseStudyImage
          variant="portrait-group"
          images={[
            {
              url: '/images/Events.png',
              alt: 'Events feed',
            },
            {
              url: '/images/Draw.png',
              alt: 'Ticket draw feature',
            },
            {
              url: '/images/Ticket.png',
              alt: 'Digital ticket wallet',
            },
          ]}
        />

        {/* Outcome */}
        <TextSection heading="Outcome">
          <p>
            Supersonic demonstrates how discovery, urgency, and accessibility
            can coexist within a high-energy product. By combining real-time
            alerts, playful interactions, and streamlined ticket access, the
            app supports confident decision-making in fast-paced environments.
          </p>
        </TextSection>
      </main>

      <Footer onNavigate={onNavigate} isCaseStudy={true} isHomepage={false} />
    </div>
  );
}
