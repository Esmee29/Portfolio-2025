import svgPaths from "./svg-1s2hm6g8qj";
import { useState } from "react";

interface MobileProps {
  onMenuClick?: () => void;
}

function IntroductionTextContainer() {
  return (
    <div className="relative shrink-0 w-full" data-name="Introduction Text Container">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center px-[6px] py-0 relative w-full">
          <p className="basis-0 font-['Inter:Medium',sans-serif] font-medium grow h-[212px] leading-[normal] min-h-px min-w-px not-italic relative shrink-0 text-[#ec4926] text-[24px]">I’m a UX/UI designer passionate about creating engaging digital products by focusing on real user needs and thoughtful interaction.</p>
        </div>
      </div>
    </div>
  );
}

function IntroductionContainer() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[48px] h-[450px] items-center left-1/2 top-[209px] translate-x-[-50%] w-[370px]" data-name="Introduction Container">
      <p className="font-['Inter:Bold',sans-serif] font-bold h-[127px] leading-[normal] not-italic relative shrink-0 text-[#ec4926] text-[48px] w-full">Hello, I’m Esmee.</p>
      <IntroductionTextContainer />
    </div>
  );
}

function MingcuteArrowDownFill() {
  return (
    <div className="absolute left-[calc(25%+79px)] size-[48px] top-[787px]" data-name="mingcute:arrow-down-fill">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 48 48">
        <g id="Group">
          <g id="Vector"></g>
          <path d={svgPaths.p3db31b00} fill="var(--fill-0, #EC4926)" id="Vector_2" />
        </g>
      </svg>
    </div>
  );
}

function EsmeeFulcher() {
  return (
    <div className="h-[29px] relative shrink-0 w-full" data-name="esmee fulcher.">
      <p className="absolute font-['Inter:Extra_Bold',sans-serif] font-extrabold inset-0 leading-[normal] not-italic text-[24px] text-black text-nowrap">esmee fulcher.</p>
    </div>
  );
}

function NavLight() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[177px]" data-name="Nav Light">
      <EsmeeFulcher />
    </div>
  );
}

function Menu() {
  return (
    <div className="relative shrink-0 size-[32px]" data-name="Menu">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g id="Menu">
          <path d={svgPaths.p1e9a100} fill="var(--fill-0, black)" id="Default" />
        </g>
      </svg>
    </div>
  );
}

function NavMenu({ onClick }: { onClick?: () => void }) {
  return (
    <button 
      onClick={onClick}
      className="content-stretch flex items-center relative shrink-0 cursor-pointer bg-transparent border-none p-0" 
      data-name="Nav Menu"
    >
      <Menu />
    </button>
  );
}

function MobileNav({ onMenuClick }: { onMenuClick?: () => void }) {
  return (
    <div className="content-stretch flex items-start justify-between px-[6px] py-[36px] relative shrink-0 w-[369px]" data-name="Mobile Nav">
      <NavLight />
      <NavMenu onClick={onMenuClick} />
    </div>
  );
}

interface ProjectProps {
  title: string;
  subtitle: string;
  imageUrl?: string;
  caseStudyLink: string;
}

// Editable project data - customize each project here
const projects = [
  {
    title: "Forager",
    subtitle: "Subtitle",
    imageUrl: "", // Add your image URL here
    caseStudyLink: "#case-study-1"
  },
  {
    title: "Parenting Pod",
    subtitle: "Subtitle",
    imageUrl: "", // Add your image URL here
    caseStudyLink: "#case-study-2"
  },
  {
    title: "Supersonic",
    subtitle: "Subtitle",
    imageUrl: "", // Add your image URL here
    caseStudyLink: "#case-study-3"
  },
  {
    title: "Kaleidoscope",
    subtitle: "Subtitle",
    imageUrl: "", // Add your image URL here
    caseStudyLink: "#case-study-4"
  }
];

function Project({ title, subtitle, imageUrl, caseStudyLink }: ProjectProps) {
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <div 
      className="content-stretch flex flex-col gap-[12px] items-start justify-center px-0 py-[24px] relative shrink-0 w-full" 
      data-name="Project"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="bg-[#d9d9d9] h-[244px] relative rounded-[6px] shrink-0 w-full overflow-hidden" data-name="Image">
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
              className="bg-black text-white px-6 py-3 rounded-full font-['Inter:Medium',sans-serif] font-medium text-[18px] hover:bg-gray-800 transition-colors"
            >
              view project
            </a>
          </div>
        )}
      </div>
      <div className="content-stretch flex items-center justify-center p-[8px] relative shrink-0">
        <p className="font-['Inter:Light',sans-serif] font-light leading-[normal] not-italic relative shrink-0 text-[#0a0a0a] text-[16px] text-nowrap">{subtitle}</p>
      </div>
      <div className="content-stretch flex items-center p-[8px] relative shrink-0" data-name="Title">
        <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] not-italic relative shrink-0 text-[24px] text-black text-nowrap">{title}</p>
      </div>
    </div>
  );
}

function ProjectsMobile() {
  return (
    <div className="content-stretch flex flex-col gap-[36px] items-start relative shrink-0 w-[372px]" data-name="Projects-Mobile">
      {projects.map((project, index) => (
        <Project key={index} {...project} />
      ))}
    </div>
  );
}

function MainContent({ onMenuClick }: { onMenuClick?: () => void }) {
  return (
    <div className="absolute content-stretch flex flex-col gap-[24px] items-start left-[20px] top-[917px] w-[372px]" data-name="Main Content">
      <MobileNav onMenuClick={onMenuClick} />
      <ProjectsMobile />
    </div>
  );
}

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
    <div className="content-stretch flex h-[43px] items-center justify-between relative shrink-0 w-full" data-name="Footer Link">
      <NavItem />
      <NavItem1 />
      <NavItem2 />
    </div>
  );
}

function FooterInfo() {
  return (
    <div className="relative shrink-0 w-full" data-name="Footer Info">
      <div className="size-full">
        <div className="content-stretch flex flex-col font-['Inter:Regular',sans-serif] font-normal gap-[36px] items-start leading-[normal] not-italic p-[12px] relative text-[#ffe] text-[16px] w-full">
          <p className="relative shrink-0 w-full">Esmee Fulcher . Designer</p>
          <p className="h-[53px] relative shrink-0 w-full">© 2025 · Designed and developed by Esmee Fulcher</p>
        </div>
      </div>
    </div>
  );
}

function Footer() {
  return (
    <div className="absolute bg-black bottom-0 content-stretch flex flex-col gap-[24px] items-start left-0 px-[12px] py-[24px] w-[412px]" data-name="Footer">
      <FooterLink />
      <FooterInfo />
    </div>
  );
}

export default function Mobile({ onMenuClick }: MobileProps = {}) {
  return (
    <div className="bg-[#fff6f2] relative size-full" data-name="Mobile">
      <div className="absolute bg-[#0a0a0a] h-[917px] left-0 top-0 w-[412px]" data-name="Background Shape" />
      <IntroductionContainer />
      <MingcuteArrowDownFill />
      <MainContent onMenuClick={onMenuClick} />
      <Footer />
    </div>
  );
}