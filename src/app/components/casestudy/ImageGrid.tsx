interface ImageGridProps {
  images: {
    url: string;
    alt: string;
  }[];
  columns?: 2 | 3;
}

export default function ImageGrid({ images, columns = 2 }: ImageGridProps) {
  const gridCols = columns === 3 
    ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' 
    : 'grid-cols-1 md:grid-cols-2';

  return (
    <div className="mb-12 md:mb-16">
      <div className={`grid ${gridCols} gap-6 md:gap-8`}>
        {images.map((image, index) => (
          <div 
            key={index} 
            className="w-full bg-gray-200 border-4 border-[#ec4926] rounded-lg overflow-hidden"
          >
            <img
              src={image.url}
              alt={image.alt}
              className="w-full h-auto object-cover"
              loading="lazy"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
