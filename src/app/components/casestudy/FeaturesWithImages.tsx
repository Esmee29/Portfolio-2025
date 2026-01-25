import { ImageWithFallback } from '@/app/components/figma/ImageWithFallback';
import KeyFeatures from './KeyFeatures';

interface FeaturesWithImagesProps {
  features: {
    title: string;
    description: string;
  }[];
  images: {
    url: string;
    alt: string;
  }[];
}

export default function FeaturesWithImages({ features, images }: FeaturesWithImagesProps) {
  return (
    <div className="w-full max-w-4xl mx-auto px-6 md:px-12 mb-12 md:mb-16">
      {/* Features Text */}
      <div className="mb-8 md:mb-10">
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
      
      {/* Images Side by Side on Large Screens */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 max-w-3xl mx-auto">
        {images.map((image, index) => (
          <div key={index} className="w-full max-w-md mx-auto bg-white border-4 border-[#ec4926] rounded-lg overflow-hidden" style={{ aspectRatio: '390/844' }}>
            <ImageWithFallback
              src={image.url}
              alt={image.alt}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
