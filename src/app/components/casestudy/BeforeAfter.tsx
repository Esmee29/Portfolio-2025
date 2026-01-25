import { ImageWithFallback } from '@/app/components/figma/ImageWithFallback';

interface BeforeAfterProps {
  beforeImage: string;
  afterImage: string;
  beforeLabel?: string;
  afterLabel?: string;
}

export default function BeforeAfter({ 
  beforeImage, 
  afterImage,
  beforeLabel = 'Before',
  afterLabel = 'After'
}: BeforeAfterProps) {
  return (
    <div className="w-full max-w-4xl mx-auto px-6 md:px-12 mb-12 md:mb-16">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-3xl mx-auto">
        {/* Before Image */}
        <div className="max-w-md mx-auto w-full">
          <p className="font-['Inter:Bold',sans-serif] font-bold text-[16px] md:text-[18px] text-black mb-3">
            {beforeLabel}
          </p>
          <div className="w-full bg-white border-4 border-[#ec4926] rounded-lg overflow-hidden" style={{ aspectRatio: '390/844' }}>
            <ImageWithFallback
              src={beforeImage}
              alt={beforeLabel}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        
        {/* After Image */}
        <div className="max-w-md mx-auto w-full">
          <p className="font-['Inter:Bold',sans-serif] font-bold text-[16px] md:text-[18px] text-black mb-3">
            {afterLabel}
          </p>
          <div className="w-full bg-white border-4 border-[#ec4926] rounded-lg overflow-hidden" style={{ aspectRatio: '390/844' }}>
            <ImageWithFallback
              src={afterImage}
              alt={afterLabel}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
