import { ImageWithFallback } from '@/app/components/figma/ImageWithFallback';

interface ImageData {
  url: string;
  url2x?: string;
  url3x?: string;
  alt: string;
  orientation?: 'portrait-full' | 'portrait-snapshot' | 'landscape';
  label?: string;
}

interface CaseStudyImageProps {
  variant:
    | 'hero'
    | 'portrait-single'
    | 'portrait-group'
    | 'before-after'
    | 'landscape-single'
    | 'landscape-group';

  images: ImageData[];
  title?: string;
  subtitle?: string;
}

/* -------------------------------- helpers -------------------------------- */

const buildSrcSet = (image: ImageData) =>
  [
    `${image.url} 1x`,
    image.url2x && `${image.url2x} 2x`,
    image.url3x && `${image.url3x} 3x`,
  ]
    .filter(Boolean)
    .join(', ');

const BORDER =
  'border-4 border-[rgba(47,77,160,0.25)] rounded-xl bg-white overflow-hidden';

/* portrait sizing rules */
const getPortraitStyle = (orientation?: ImageData['orientation']) => {
  if (orientation === 'portrait-snapshot') {
    return {
      width: 420,
      aspectRatio: '780 / 1346',
      padding: '16px',
      fit: 'object-contain',
    } as const;
  }

  // full app screen
  return {
    width: 390,
    aspectRatio: '780 / 1688',
    padding: '0px',
    fit: 'object-cover',
  } as const;
};

/* -------------------------------- component -------------------------------- */

export default function CaseStudyImage({
  variant,
  images,
  title,
  subtitle,
}: CaseStudyImageProps) {
  /* ============================== HERO ============================== */
  if (variant === 'hero') {
    const image = images[0];

    return (
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-16">
        {title && (
          <h1 className="text-5xl md:text-6xl font-bold mb-4">{title}</h1>
        )}
        {subtitle && (
          <p className="text-lg text-gray-600 mb-12">{subtitle}</p>
        )}

        <div className={`max-w-6xl mx-auto ${BORDER}`}>
          <img
            src={image.url}
            srcSet={buildSrcSet(image)}
            alt={image.alt}
            className="w-full h-auto object-cover"
            loading="eager"
          />
        </div>
      </section>
    );
  }

  /* ======================= PORTRAIT GROUP ========================== */
  if (variant === 'portrait-group') {
    return (
      <section className="flex flex-wrap justify-center gap-10 px-6 md:px-12 my-20">
        {images.map((image, index) => {
          const style = getPortraitStyle(image.orientation);

          return (
            <div
              key={index}
              className={BORDER}
              style={{
                width: style.width,
                aspectRatio: style.aspectRatio,
                padding: style.padding,
              }}
            >
              <ImageWithFallback
                src={image.url}
                alt={image.alt}
                className={`w-full h-full ${style.fit}`}
              />
            </div>
          );
        })}
      </section>
    );
  }

  /* ========================== BEFORE / AFTER ========================== */
  if (variant === 'before-after') {
    return (
      <section className="flex flex-wrap justify-center gap-14 px-6 md:px-12 my-20">
        {images.map((image, index) => {
          const style = getPortraitStyle(image.orientation);

          return (
            <div key={index} className="text-center">
              {image.label && (
                <p className="font-semibold mb-4">{image.label}</p>
              )}

              <div
                className={BORDER}
                style={{
                  width: style.width,
                  aspectRatio: style.aspectRatio,
                  padding: style.padding,
                }}
              >
                <ImageWithFallback
                  src={image.url}
                  alt={image.alt}
                  className={`w-full h-full ${style.fit}`}
                />
              </div>
            </div>
          );
        })}
      </section>
    );
  }

  /* ======================= LANDSCAPE SINGLE ========================== */
  if (variant === 'landscape-single') {
    const image = images[0];

    return (
      <section className="px-6 md:px-12 my-20">
        <div className={`max-w-5xl mx-auto ${BORDER}`}>
          <img
            src={image.url}
            srcSet={buildSrcSet(image)}
            alt={image.alt}
            className="w-full h-auto"
          />
        </div>
      </section>
    );
  }

  /* ======================= LANDSCAPE GROUP =========================== */
  if (variant === 'landscape-group') {
    return (
      <section className="px-6 md:px-12 my-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {images.map((image, index) => (
            <div key={index} className={BORDER}>
              <img
                src={image.url}
                srcSet={buildSrcSet(image)}
                alt={image.alt}
                className="w-full h-auto"
              />
            </div>
          ))}
        </div>
      </section>
    );
  }

  return null;
}
