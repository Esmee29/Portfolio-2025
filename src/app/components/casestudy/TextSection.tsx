interface TextSectionProps {
  heading?: string;
  children: React.ReactNode;
}

export default function TextSection({ heading, children }: TextSectionProps) {
  return (
    <div className="w-full max-w-4xl mx-auto px-6 md:px-12 mb-12 md:mb-16">
      {heading && (
        <h2 className="mb-6">
          {heading}
        </h2>
      )}
      <div className="prose max-w-none [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-2 [&_ul]:mt-4 [&_ul]:mb-6 [&_li]:font-['Inter:Regular',sans-serif] [&_li]:text-[16px] [&_li]:md:text-[18px] [&_li]:text-black [&_li]:leading-relaxed">
        {children}
      </div>
    </div>
  );
}
