import { ImageWithFallback } from '@/app/components/figma/ImageWithFallback';

interface ImageStackProps {
  images: {
    url: string;
    alt: string;
  }[];
}

export default function ImageStack({ images }: ImageStackProps) {
  // Determine grid columns based on number of images
  const gridCols = images.length === 4 
    ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4' 
    : 'grid-cols-1 lg:grid-cols-3';

  return (
    <div className="w-full max-w-6xl mx-auto px-6 md:px-12 mb-12 md:mb-16">
      <div className={`grid ${gridCols} gap-6 lg:gap-8`}>
        {images.map((image, index) => (
          <div key={index} className="w-full max-w-md mx-auto lg:max-w-none bg-white border-4 border-[#ec4926] rounded-lg overflow-hidden" style={{ aspectRatio: '390/844' }}>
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
