interface Detail {
  label: string;
  value: string;
}

interface ProjectDetailsProps {
  details: Detail[];
}

export default function ProjectDetails({ details }: ProjectDetailsProps) {
  return (
    <div className="w-full max-w-4xl mx-auto px-6 md:px-12 mb-12 md:mb-16">
      <ul className="space-y-2">
        {details.map((detail, index) => (
          <li key={index} className="flex gap-2">
            <span className="font-['Inter:Bold',sans-serif] font-bold text-[16px] md:text-[18px] text-black">
              {detail.label}:
            </span>
            <span className="font-['Inter:Regular',sans-serif] text-[16px] md:text-[18px] text-black">
              {detail.value}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
