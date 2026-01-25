interface ProjectMetaProps {
  role: string;
  platform: string;
  projectType: string;
  focusAreas: string[];
}

export default function ProjectMeta({ role, platform, projectType, focusAreas }: ProjectMetaProps) {
  return (
    <div className="w-full max-w-4xl mx-auto px-6 md:px-12 mb-12 md:mb-16">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
        <div>
          <h4 className="font-['Inter:Bold',sans-serif] font-bold text-[14px] md:text-[16px] text-black mb-2 uppercase tracking-wide">Role</h4>
          <p className="text-[16px] md:text-[18px] text-black">{role}</p>
        </div>
        
        <div>
          <h4 className="font-['Inter:Bold',sans-serif] font-bold text-[14px] md:text-[16px] text-black mb-2 uppercase tracking-wide">Platform</h4>
          <p className="text-[16px] md:text-[18px] text-black">{platform}</p>
        </div>
        
        <div>
          <h4 className="font-['Inter:Bold',sans-serif] font-bold text-[14px] md:text-[16px] text-black mb-2 uppercase tracking-wide">Project Type</h4>
          <p className="text-[16px] md:text-[18px] text-black">{projectType}</p>
        </div>
        
        <div>
          <h4 className="font-['Inter:Bold',sans-serif] font-bold text-[14px] md:text-[16px] text-black mb-2 uppercase tracking-wide">Focus Areas</h4>
          <p className="text-[16px] md:text-[18px] text-black">{focusAreas.join(', ')}</p>
        </div>
      </div>
    </div>
  );
}
