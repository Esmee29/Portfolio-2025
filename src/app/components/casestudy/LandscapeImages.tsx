import { ImageWithFallback } from '@/app/components/figma/ImageWithFallback';

interface LandscapeImagesProps {
  images: {
    url: string;
    url2x?: string;
    url3x?: string;
    alt: string;
  }[];
  columns?: 1 | 2 | 3;
  aspectRatio?: string;
}

export default function LandscapeImages({ images, columns = 2, aspectRatio = '1440/1800' }: LandscapeImagesProps) {
  // When columns = 1 or 3, stack vertically
  if (columns === 1 || columns === 3) {
    return (
      <div className="w-full mx-auto px-6 md:px-12 mb-12 md:mb-16" style={{ maxWidth: '900px' }}>
        <div className="space-y-6 md:space-y-8">
          {images.map((image, index) => {
            const srcSet = [
              `${image.url} 1x`,
              image.url2x && `${image.url2x} 2x`,
              image.url3x && `${image.url3x} 3x`
            ].filter(Boolean).join(', ');
            
            return (
              <div 
                key={index} 
                className="w-full bg-white border-4 border-[#ec4926] rounded-lg overflow-hidden"
              >
                <img
                  src={image.url}
                  srcSet={srcSet}
                  alt={image.alt}
                  className="w-full h-auto"
                />
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // Original 2-column layout
  return (
    <div className="w-full mx-auto px-6 md:px-12 mb-12 md:mb-16" style={{ maxWidth: '900px' }}>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
        {images.map((image, index) => {
          const srcSet = [
            `${image.url} 1x`,
            image.url2x && `${image.url2x} 2x`,
            image.url3x && `${image.url3x} 3x`
          ].filter(Boolean).join(', ');
          
          return (
            <div 
              key={index} 
              className="w-full bg-white border-4 border-[#ec4926] rounded-lg overflow-hidden"
            >
              <img
                src={image.url}
                srcSet={srcSet}
                alt={image.alt}
                className="w-full h-auto"
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
