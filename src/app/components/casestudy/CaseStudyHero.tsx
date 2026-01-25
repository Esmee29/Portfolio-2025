interface CaseStudyHeroProps {
  title: string;
  subtitle: string;
  imageUrl: string;
  imageUrl2x?: string;
  imageUrl3x?: string;
}

export default function CaseStudyHero({ title, subtitle, imageUrl, imageUrl2x, imageUrl3x }: CaseStudyHeroProps) {
  const srcSet = [
    `${imageUrl} 1x`,
    imageUrl2x && `${imageUrl2x} 2x`,
    imageUrl3x && `${imageUrl3x} 3x`
  ].filter(Boolean).join(', ');
  return (
    <div className="w-full max-w-4xl mx-auto px-6 md:px-12 py-12 md:py-16">
      <h1 className="font-['Inter:Bold',sans-serif] font-bold text-[48px] md:text-[64px] lg:text-[72px] mb-4">
        {title}
      </h1>
      <p className="text-[18px] md:text-[20px] text-gray-600 mb-12">
        {subtitle}
      </p>
      
      {/* Hero Image */}
      <div className="w-full h-[400px] md:h-[500px] lg:h-[600px] bg-gray-200 border-4 border-[#ec4926] rounded-lg overflow-hidden">
        <img
          src={imageUrl}
          srcSet={srcSet}
          alt={title}
          className="w-full h-full object-cover"
          loading="eager"
        />
      </div>
    </div>
  );
}
