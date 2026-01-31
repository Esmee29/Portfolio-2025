import { useState, useEffect } from 'react';
import Header from './components/Header';
import Navigation from './components/Navigation';
import ProjectCard from './components/ProjectCard';
import Footer from './components/Footer';
import { projects } from './data/projects';
import Supersonic from './pages/Supersonic';
import ParentingPod from './pages/ParentingPod';
import ArcAndAsh from './pages/ArcAndAsh';
import About from './pages/About';
import Contact from './pages/Contact';
import ImageSettings from './pages/ImageSettings';

export default function App() {
  // Initialize page from URL path
  const getInitialPage = () => {
    const path = window.location.pathname;
    if (path === '/' || path === '') return 'home';
    return path.substring(1); // Remove leading slash
  };

  const [currentPage, setCurrentPage] = useState(getInitialPage());

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
    // Update URL in address bar
    const newPath = page === 'home' ? '/' : `/${page}`;
    window.history.pushState({}, '', newPath);
    window.scrollTo(0, 0);
  };

  // Handle browser back/forward buttons
  useEffect(() => {
    const handlePopState = () => {
      setCurrentPage(getInitialPage());
      window.scrollTo(0, 0);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Show case study pages
  if (currentPage === 'supersonic') {
    return <Supersonic onNavigate={handleNavigate} />;
  }

  if (currentPage === 'parenting-pod') {
    return <ParentingPod onNavigate={handleNavigate} />;
  }

  if (currentPage === 'arc-and-ash') {
    return <ArcAndAsh onNavigate={handleNavigate} />;
  }

  // Show About page
  if (currentPage === 'about') {
    return <About onNavigate={handleNavigate} />;
  }

  // Show Contact page
  if (currentPage === 'contact') {
    return <Contact onNavigate={handleNavigate} />;
  }

  // Show Image Settings page
  if (currentPage === 'image-settings') {
    return <ImageSettings onNavigate={handleNavigate} />;
  }

  // Show homepage
  return (
    <div className="min-h-screen bg-[#fff6f2] flex flex-col">
      {/* Header */}
      <Header />
      
      {/* Navigation */}
      <Navigation isHomepage={true} onNavigate={handleNavigate} />
      
      {/* Projects Section */}
      <main id="projects" className="flex-1 w-full max-w-4xl mx-auto px-6 md:px-12 py-12 md:py-16">
        <h2 className="font-['Inter:Bold',sans-serif] font-bold text-[32px] md:text-[40px] lg:text-[48px] text-black mb-8 md:mb-12">
          projects
        </h2>
        <div className="grid grid-cols-1 gap-12 md:gap-16 lg:gap-20">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              title={project.title}
              subtitle={project.subtitle}
              imageUrl={project.imageUrl}
              caseStudyLink={project.caseStudyLink}
              onNavigate={handleNavigate}
            />
          ))}
        </div>
      </main>
      
      {/* Footer */}
      <Footer onNavigate={handleNavigate} isCaseStudy={false} isHomepage={true} />
    </div>
  );
}