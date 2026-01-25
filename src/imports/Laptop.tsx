import svgPaths from "./svg-re17thb5kj";
import { useState } from "react";

function NavItem() {
  return (
    <div className="content-stretch flex items-center justify-center px-[24px] py-[12px] relative shrink-0" data-name="nav item">
      <p className="font-['Inter:Extra_Bold',sans-serif] font-extrabold leading-[normal] not-italic relative shrink-0 text-[#ffe] text-[16px] text-nowrap">projects</p>
    </div>
  );
}

function NavItem1() {
  return (
    <div className="content-stretch flex items-center justify-center px-[24px] py-[12px] relative shrink-0" data-name="nav item">
      <p className="font-['Inter:Extra_Bold',sans-serif] font-extrabold leading-[normal] not-italic relative shrink-0 text-[#ffe] text-[16px] text-nowrap">{`about `}</p>
    </div>
  );
}

function NavItem2() {
  return (
    <div className="content-stretch flex items-center justify-center px-[24px] py-[12px] relative shrink-0" data-name="nav item">
      <p className="font-['Inter:Extra_Bold',sans-serif] font-extrabold leading-[normal] not-italic relative shrink-0 text-[#ffe] text-[16px] text-nowrap">contact</p>
    </div>
  );
}

function FooterLink() {
  return (
    <div className="content-stretch flex gap-[64px] h-[43px] items-center justify-center relative shrink-0 w-[1280px]" data-name="Footer Link">
      <NavItem />
      <NavItem1 />
      <NavItem2 />
    </div>
  );
}

function FooterInfo() {
  return (
    <div className="content-stretch flex flex-col font-['Inter:Regular',sans-serif] font-normal gap-[36px] items-start leading-[normal] not-italic p-[12px] relative shrink-0 text-[#ffe] text-[16px] w-[1280px]" data-name="Footer Info">
      <p className="relative shrink-0 w-full">Esmee Fulcher . Designer</p>
      <p className="h-[53px] relative shrink-0 w-full">© 2025 · Designed and developed by Esmee Fulcher</p>
    </div>
  );
}

function Footer() {
  return (
    <div className="absolute bg-black bottom-0 content-stretch flex flex-col gap-[24px] items-start left-0 px-[12px] py-[24px] w-[1280px]" data-name="Footer">
      <FooterLink />
      <FooterInfo />
    </div>
  );
}

function Introduction() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[72px] items-start leading-[normal] left-1/2 not-italic text-[#0a0a0a] top-[184px] translate-x-[-50%] w-[810px]" data-name="Introduction">
      <p className="font-['Inter:Bold',sans-serif] font-bold h-[58px] relative shrink-0 text-[64px] w-full">Hello, I’m Esmee.</p>
      <p className="font-['Inter:Medium',sans-serif] font-medium h-[209px] relative shrink-0 text-[48px] w-full">I’m a UX/UI designer passionate about creating engaging digital products by focusing on real user needs and thoughtful interaction.</p>
    </div>
  );
}

function MingcuteArrowDownFill() {
  return (
    <div className="absolute left-1/2 size-[44px] top-[783px] translate-x-[-50%]" data-name="mingcute:arrow-down-fill">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 44 44">
        <g id="Group">
          <g id="Vector"></g>
          <path d={svgPaths.p2e476e80} fill="var(--fill-0, black)" id="Vector_2" />
        </g>
      </svg>
    </div>
  );
}

function EsmeeFulcher() {
  return (
    <div className="h-[29px] relative shrink-0 w-[177px]" data-name="esmee fulcher.">
      <p className="absolute font-['Inter:Extra_Bold',sans-serif] font-extrabold inset-0 leading-[normal] not-italic text-[24px] text-black text-nowrap">esmee fulcher.</p>
    </div>
  );
}

function Logo() {
  return (
    <div className="content-stretch flex items-center justify-center px-[32px] py-[24px] relative shrink-0" data-name="Logo">
      <EsmeeFulcher />
    </div>
  );
}

function NavItem3() {
  return (
    <div className="content-stretch flex items-center justify-center px-[24px] py-[12px] relative shrink-0" data-name="nav item">
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[normal] not-italic relative shrink-0 text-[#0a0a0a] text-[24px] text-nowrap">projects</p>
    </div>
  );
}

function NavItem4() {
  return (
    <div className="content-stretch flex items-center justify-center px-[24px] py-[12px] relative shrink-0" data-name="nav item">
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[normal] not-italic relative shrink-0 text-[#0a0a0a] text-[24px] text-nowrap">about</p>
    </div>
  );
}

function NavItem5() {
  return (
    <div className="content-stretch flex items-center justify-center px-[24px] py-[12px] relative shrink-0" data-name="nav item">
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[normal] not-italic relative shrink-0 text-[#0a0a0a] text-[24px] text-nowrap">contact</p>
    </div>
  );
}

function Navigation() {
  return (
    <div className="content-stretch flex gap-[32px] items-center px-[32px] py-[24px] relative shrink-0" data-name="Navigation">
      <NavItem3 />
      <NavItem4 />
      <NavItem5 />
    </div>
  );
}

function Navigation1() {
  return (
    <div className="absolute content-stretch flex items-center justify-between left-[20px] top-[1024px] w-[1221px]" data-name="Navigation">
      <Logo />
      <Navigation />
    </div>
  );
}

function Subtitle() {
  return (
    <div className="content-stretch flex items-center justify-center p-[8px] relative shrink-0" data-name="Subtitle">
      <p className="font-['Inter:Light',sans-serif] font-light leading-[normal] not-italic relative shrink-0 text-[#0a0a0a] text-[16px] text-nowrap">Subtitle</p>
    </div>
  );
}

function Title() {
  return (
    <div className="content-stretch flex items-center p-[8px] relative shrink-0" data-name="Title">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] not-italic relative shrink-0 text-[36px] text-black text-nowrap">Title</p>
    </div>
  );
}

interface ProjectProps {
  title: string;
  subtitle: string;
  imageUrl?: string;
  caseStudyLink: string;
}

function Project({ title, subtitle, imageUrl, caseStudyLink }: ProjectProps) {
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <div 
      className="content-stretch flex flex-col gap-[12px] h-[813px] items-start justify-center px-0 py-[24px] relative shrink-0 w-full" 
      data-name="Project"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="bg-[#d9d9d9] h-[680px] relative rounded-[6px] shrink-0 w-full overflow-hidden" data-name="Image">
        {imageUrl && (
          <img 
            src={imageUrl} 
            alt={title}
            className="w-full h-full object-cover"
          />
        )}
        <div aria-hidden="true" className="absolute border-[#ec4926] border-[3px] border-solid inset-0 pointer-events-none rounded-[6px]" />
        
        {/* Black bubble tooltip */}
        {isHovered && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/30">
            <a 
              href={caseStudyLink} 
              className="bg-black text-white px-8 py-4 rounded-full font-['Inter:Medium',sans-serif] font-medium text-[20px] hover:bg-gray-800 transition-colors"
            >
              view project
            </a>
          </div>
        )}
      </div>
      <div className="content-stretch flex items-center justify-center p-[8px] relative shrink-0">
        <p className="font-['Inter:Light',sans-serif] font-light leading-[normal] not-italic relative shrink-0 text-[#0a0a0a] text-[16px] text-nowrap">{subtitle}</p>
      </div>
      <div className="content-stretch flex items-center p-[8px] relative shrink-0">
        <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] not-italic relative shrink-0 text-[36px] text-black text-nowrap">{title}</p>
      </div>
    </div>
  );
}

// Editable project data - customize each project here
const projects = [
  {
    title: "Project One",
    subtitle: "Subtitle One",
    imageUrl: "", // Add your image URL here
    caseStudyLink: "#case-study-1"
  },
  {
    title: "Project Two",
    subtitle: "Subtitle Two",
    imageUrl: "", // Add your image URL here
    caseStudyLink: "#case-study-2"
  },
  {
    title: "Project Three",
    subtitle: "Subtitle Three",
    imageUrl: "", // Add your image URL here
    caseStudyLink: "#case-study-3"
  },
  {
    title: "Project Four",
    subtitle: "Subtitle Four",
    imageUrl: "", // Add your image URL here
    caseStudyLink: "#case-study-4"
  }
];

function Frame() {
  return (
    <div className="content-stretch flex flex-col gap-[64px] items-center justify-center px-0 py-[12px] relative shrink-0 w-full">
      {projects.map((project, i) => (
        <Project 
          key={i}
          title={project.title}
          subtitle={project.subtitle}
          imageUrl={project.imageUrl}
          caseStudyLink={project.caseStudyLink}
        />
      ))}
    </div>
  );
}

function Frame1() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[48px] items-center left-[calc(8.33%+7.33px)] top-[1175px] w-[1030px]">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold h-[44px] leading-[normal] not-italic relative shrink-0 text-[36px] text-black text-center w-full">Projects</p>
      <Frame />
    </div>
  );
}

export default function Laptop() {
  return (
    <div className="bg-white relative size-full" data-name="Laptop">
      <Footer />
      <div className="absolute bg-[#ec4926] h-[1024px] left-0 top-0 w-[1280px]" data-name="Background" />
      <Introduction />
      <MingcuteArrowDownFill />
      <Navigation1 />
      <Frame1 />
    </div>
  );
}