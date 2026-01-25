import svgPaths from "./svg-v7jd0kohsw";

function EsmeeFulcher() {
  return (
    <div className="h-[29px] relative shrink-0 w-full" data-name="esmee fulcher.">
      <p className="absolute font-['Inter:Extra_Bold',sans-serif] font-extrabold inset-0 leading-[normal] not-italic text-[24px] text-black text-nowrap">esmee fulcher.</p>
    </div>
  );
}

function Logo() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[177px]" data-name="Logo">
      <EsmeeFulcher />
    </div>
  );
}

function Menu() {
  return (
    <div className="relative shrink-0 size-[32px]" data-name="Menu">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g id="Menu">
          <path d={svgPaths.p1ba0c4e0} fill="var(--fill-0, black)" id="Click" />
        </g>
      </svg>
    </div>
  );
}

function CloseButton() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Close Button">
      <Menu />
    </div>
  );
}

function MobileNav() {
  return (
    <div className="absolute content-stretch flex items-start justify-between left-[22px] px-[6px] py-[36px] top-0 w-[369px]" data-name="Mobile Nav">
      <Logo />
      <CloseButton />
    </div>
  );
}

function NavItem() {
  return (
    <div className="h-[95px] relative shrink-0 w-full" data-name="nav item">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center px-[36px] py-[24px] relative size-full">
          <p className="font-['Inter:Medium',sans-serif] font-medium leading-[normal] not-italic relative shrink-0 text-[#0a0a0a] text-[36px] text-nowrap">projects</p>
        </div>
      </div>
    </div>
  );
}

function NavItem1() {
  return (
    <div className="h-[95px] relative shrink-0 w-full" data-name="nav item">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center px-[36px] py-[24px] relative size-full">
          <p className="font-['Inter:Medium',sans-serif] font-medium leading-[normal] not-italic relative shrink-0 text-[#0a0a0a] text-[36px] text-nowrap">about</p>
        </div>
      </div>
    </div>
  );
}

function NavItem2() {
  return (
    <div className="h-[95px] relative shrink-0 w-full" data-name="nav item">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center px-[36px] py-[24px] relative size-full">
          <p className="font-['Inter:Medium',sans-serif] font-medium leading-[normal] not-italic relative shrink-0 text-[#0a0a0a] text-[36px] text-nowrap">contact</p>
        </div>
      </div>
    </div>
  );
}

function MenuItems() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[36px] items-center justify-center left-[18px] px-0 py-[36px] top-1/2 translate-y-[-50%] w-[374px]" data-name="Menu Items">
      <NavItem />
      <NavItem1 />
      <NavItem2 />
    </div>
  );
}

export default function AndroidCompact() {
  return (
    <div className="bg-white relative size-full" data-name="Android Compact - 1">
      <MobileNav />
      <MenuItems />
    </div>
  );
}