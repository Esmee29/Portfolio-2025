interface TwoColumnLayoutProps {
  imageUrl: string;
  alt: string;
  imagePosition?: 'left' | 'right';
  heading?: string;
  children: React.ReactNode;
}

export default function TwoColumnLayout({ 
  imageUrl, 
  alt, 
  imagePosition = 'left',
  heading,
  children 
}: TwoColumnLayoutProps) {
  return (
    <div className="mb-12 md:mb-16">
      {/* Mobile & Tablet: Stack vertically - Text first, then image */}
      <div className="lg:hidden">
        {heading && (
          <h2 className="mb-6">
            {heading}
          </h2>
        )}
        <div className="prose max-w-none mb-8">
          {children}
        </div>
        <div className="w-full max-w-md mx-auto h-[400px] md:h-[500px] lg:h-[600px] bg-gray-200 border-4 border-[rgba(47,77,160,0.25)] rounded-lg overflow-hidden">
          <img
            src={imageUrl}
            alt={alt}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </div>
      </div>

      {/* Desktop: Two columns side by side */}
      <div className="hidden lg:grid lg:grid-cols-2 lg:gap-12 lg:items-start">
        {imagePosition === 'left' ? (
          <>
            {/* Image on left */}
            <div className="w-full max-w-md mx-auto h-[400px] md:h-[500px] lg:h-[600px] bg-gray-200 border-4 border-[rgba(47,77,160,0.25)] rounded-lg overflow-hidden">
              <img
                src={imageUrl}
                alt={alt}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            {/* Text on right */}
            <div>
              {heading && (
                <h2 className="mb-6">
                  {heading}
                </h2>
              )}
              <div className="prose max-w-none">
                {children}
              </div>
            </div>
          </>
        ) : (
          <>
            {/* Text on left */}
            <div>
              {heading && (
                <h2 className="mb-6">
                  {heading}
                </h2>
              )}
              <div className="prose max-w-none">
                {children}
              </div>
            </div>
            {/* Image on right */}
            <div className="w-full max-w-md mx-auto h-[400px] md:h-[500px] lg:h-[600px] bg-gray-200 border-4 border-[rgba(47,77,160,0.25)] rounded-lg overflow-hidden">
              <img
                src={imageUrl}
                alt={alt}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </>
        )}
      </div>
    </div>
  );
}
