interface QuoteBlockProps {
  quote: string;
  author?: string;
}

export default function QuoteBlock({ quote, author }: QuoteBlockProps) {
  return (
    <div className="mb-12 md:mb-16">
      <blockquote className="border-l-4 border-[#ec4926] pl-6 md:pl-8 py-4">
        <p className="text-[20px] md:text-[24px] lg:text-[28px] font-['Inter:Regular',sans-serif] text-gray-700 italic leading-relaxed">
          "{quote}"
        </p>
        {author && (
          <cite className="block mt-4 text-[16px] md:text-[18px] text-gray-500 not-italic">
            — {author}
          </cite>
        )}
      </blockquote>
    </div>
  );
}
