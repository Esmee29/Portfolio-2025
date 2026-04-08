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
    <div className="min-h-screen bg-background flex flex-col overflow-x-hidden">
      <Navigation isCaseStudy={true} onNavigate={onNavigate} />

      <main className="flex-1 w-full overflow-x-hidden">
        {/* Hero */}
        <CaseStudyImage
          variant="hero"
          title="Supersonic"
          subtitle="Mobile ticketing & events app"
          images={[
            {
              url: '/images/Super-Hero.png',
              alt: 'Supersonic mobile app hero',
            },
          ]}
        />

        {/* Project Meta */}
        <ProjectMeta
          role="Product & UX Designer"
          platform="Mobile"
          projectType="Concept"
          focusAreas={['Fast-Paced Interaction', 'Accessibility', 'Clarity', 'Decision Making']}
        />

        {/* Overview */}
        <TextSection heading="Project Overview">
          <p>
            Supersonic is a mobile ticketing experience designed for fast-paced, high-energy environments such as live music events.</p>
            <p>The project explores how speed, clarity, and accessibility can coexist within a product where users need to make quick decisions under pressure. The final outcome focuses on reducing friction in ticket discovery and access, enabling users to act quickly and confidently.</p>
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
            The themes of <strong>crowd</strong>, <strong>movement</strong>, and{' '}
            <strong>supersonic pace</strong> informed the direction of the product — shaping a fast, music-led experience that reflects the energy and urgency of live events.
          </p>
        </TextSection>

        {/* User Research */}
        <TextSection heading="User Research">
          <p>
            Due to limited access to direct users, I conducted generative research through competitor analysis of platforms such as Ticketmaster and Dice.
          </p>
          <p className="mb-4">
            This involved analysing onboarding, discovery flows, and ticket access journeys to identify friction points and behavioural patterns.
          </p>

          <h4 className="font-bold mb-3">Key Observations</h4>
          <ul className="list-disc list-inside ml-4 mb-6">
            <li>Complex seating maps create uncertainty and slow decision-making</li>
            <li>Dynamic pricing introduces pressure and reduces trust</li>
            <li>Overloaded interfaces increase cognitive load</li>
            <li>Personalised onboarding improves relevance and engagement</li>
          </ul>

          <h4 className="font-bold mb-3">Key Insights</h4>
          <ul className="list-disc list-inside ml-4 mb-6">
            <li>Users need to make fast decisions in high-pressure environments</li>
            <li>Too many options increase decision time (Hick’s Law)</li>
            <li>Lack of clarity reduces confidence and delays action</li>
            <li>Users prioritise speed and certainty over exploration</li>
          </ul>

          <h4 className="font-bold mb-3">Jobs To Be Done (JTBD)</h4>
          <p className="mb-6">
            <em>"When I discover an event I like, I want to quickly understand if it's worth attending and secure a ticket before it sells out."</em>
          </p>

          <h4 className="font-bold mb-3">Mental Model</h4>
          <p className="mb-4">Users expect:</p>
          <ul className="list-disc list-inside ml-4">
            <li>Immediate access to relevant events</li>
            <li>Clear, scannable information</li>
            <li>Minimal steps to complete actions</li>
          </ul>
        </TextSection>

        {/* Problem & Solution */}
        <TextSection heading="Problem & Solution">
          <h4 className="font-bold mb-3">Problem</h4>
          <p className="mb-8">
            Music fans often miss events due to delayed ticket notifications, fragmented discovery platforms, and complex booking flows that slow down decision-making.
          </p>

          <h4 className="font-bold mb-3">Solution</h4>
          <p>
            Supersonic streamlines the journey from discovery to attendance.
            Users can follow artists, receive real-time alerts, and access
            tickets quickly — reducing friction while maintaining excitement.
          </p>
        </TextSection>

        {/* Approach */}
        <TextSection heading="Approach">
          <p>
            The design process focused on mapping key user journeys and identifying friction points within discovery and ticket purchase flows. Wireframes were used to test layout, hierarchy, and navigation before developing high-fidelity UI.
          </p>
          <p className="mt-4 font-medium">Design decisions prioritised:</p>
          <ul className="list-disc list-inside ml-4">
            <li>Speed of interaction</li>
            <li>Clear information hierarchy</li>
            <li>Reduced cognitive load in time-sensitive moments</li>
          </ul>
        </TextSection>

        {/* Core Experience */}
        <TextSection heading="Core Experience">
          <p>
            The experience supports rapid decision-making by enabling users to move seamlessly from browsing events to securing tickets. Key interactions are designed to be intuitive, with minimal steps and clear feedback throughout.</p>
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
            Early designs prioritised atmosphere and motion but revealed issues with contrast and clarity in low-light environments.
          </p>
          <p>
            The interface was refined using WCAG-informed improvements, increasing contrast, strengthening typographic hierarchy, and improving interaction clarity while maintaining the brand’s energy.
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
                'Personalised recommendations based on listening habits and location.',
            },
            {
              title: 'Real-Time Alerts',
              description:
                'Timely notifications for ticket releases and limited drops.',
            },
            {
              title: 'Ticket Draws',
              description:
                'Timed, artist-led giveaways introducing playfulness to the experience.',
            },
            {
              title: 'Digital Tickets',
              description:
                'Stored tickets with QR codes for fast, contactless entry.',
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
            Supersonic demonstrates how UX design can support fast-paced, real-world interactions. By combining clear structure, responsive interactions, and accessible design, the final product enables users to act quickly and confidently.
          </p>
        </TextSection>
      </main>

      <Footer onNavigate={onNavigate} isCaseStudy={true} isHomepage={false} />
    </div>
  );
}
