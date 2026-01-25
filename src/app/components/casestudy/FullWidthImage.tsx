interface FullWidthImageProps {
  imageUrl: string;
  alt: string;
  caption?: string;
}

export default function FullWidthImage({ imageUrl, alt, caption }: FullWidthImageProps) {
  return (
    <div className="mb-12 md:mb-16">
      <div className="w-full bg-gray-200 border-4 border-[#ec4926] rounded-lg overflow-hidden">
        <img
          src={imageUrl}
          alt={alt}
          className="w-full h-auto object-cover"
          loading="lazy"
        />
      </div>
      {caption && (
        <p className="text-[14px] md:text-[16px] text-gray-500 mt-4 text-center italic">
          {caption}
        </p>
      )}
    </div>
  );
}
