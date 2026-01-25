import { ImageWithFallback } from '@/app/components/figma/ImageWithFallback';

interface TwoImagesProps {
  images: {
    url: string;
    alt: string;
  }[];
}

export default function TwoImages({ images }: TwoImagesProps) {
  return (
    <div className="w-full max-w-4xl mx-auto px-6 md:px-12 mb-12 md:mb-16">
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
