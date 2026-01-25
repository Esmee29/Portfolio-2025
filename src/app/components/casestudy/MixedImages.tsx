import { ImageWithFallback } from '@/app/components/figma/ImageWithFallback';

interface MixedImagesProps {
  images: {
    url: string;
    url2x?: string;
    url3x?: string;
    alt: string;
    orientation: 'landscape' | 'portrait';
  }[];
}

export default function MixedImages({ images }: MixedImagesProps) {
  return (
    <div className="w-full max-w-7xl mx-auto px-6 md:px-12 mb-12 md:mb-16">
      <div className="flex flex-col gap-8 md:gap-12">
        {images.map((image, index) => {
          const srcSet = [
            `${image.url} 1x`,
            image.url2x && `${image.url2x} 2x`,
            image.url3x && `${image.url3x} 3x`
          ].filter(Boolean).join(', ');
          
          return (
            <div 
              key={index} 
              className="w-full bg-white border-4 border-[#ec4926] rounded-lg overflow-hidden mx-auto"
              style={{
                aspectRatio: image.orientation === 'landscape' ? '1440/1024' : '780/1688',
                maxWidth: image.orientation === 'portrait' ? '390px' : '100%'
              }}
            >
              <img
                src={image.url}
                srcSet={srcSet}
                alt={image.alt}
                className="w-full h-full object-contain"
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
