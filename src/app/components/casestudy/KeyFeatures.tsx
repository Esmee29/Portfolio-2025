interface Feature {
  title: string;
  description: string;
}

interface KeyFeaturesProps {
  features: Feature[];
}

export default function KeyFeatures({ features }: KeyFeaturesProps) {
  return (
    <div className="w-full max-w-4xl mx-auto px-6 md:px-12 py-8 md:py-12">
      <h3 className="font-['Inter:Bold',sans-serif] font-bold text-[24px] md:text-[28px] lg:text-[32px] text-black mb-6 md:mb-8">
        Key Features
      </h3>
      <ul className="space-y-4 md:space-y-5">
        {features.map((feature, index) => (
          <li key={index} className="flex gap-3 md:gap-4">
            <span className="text-[#ec4926] mt-1 flex-shrink-0">•</span>
            <div>
              <span className="font-['Inter:Bold',sans-serif] font-bold text-[16px] md:text-[18px] text-black">
                {feature.title}
              </span>
              <span className="font-['Inter:Regular',sans-serif] text-[16px] md:text-[18px] text-black">
                {' — '}
                {feature.description}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
