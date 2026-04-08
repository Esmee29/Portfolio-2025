import Navigation from '@/app/components/Navigation';
import Footer from '@/app/components/Footer';

interface ImageSettingsProps {
  onNavigate: (page: string) => void;
}

export default function ImageSettings({ onNavigate }: ImageSettingsProps) {
  return (
    <div className="min-h-screen bg-background flex flex-col overflow-x-hidden">
      {/* Navigation */}
      <Navigation isHomepage={false} isCaseStudy={false} onNavigate={onNavigate} />
      
      {/* Content */}
      <main className="flex-1 w-full overflow-x-hidden px-6 md:px-12 py-12">
        <div className="max-w-6xl mx-auto">
          <h1 className="font-['Inter:Bold',sans-serif] font-bold text-[48px] md:text-[64px] mb-12">
            Case Study Image Settings
          </h1>
          
          {/* Supersonic */}
          <section className="mb-16">
            <h2 className="font-['Inter:Bold',sans-serif] font-bold text-[32px] md:text-[40px] mb-8 text-[#ec4926]">
              Supersonic
            </h2>
            
            <div className="space-y-6">
              <div className="border-l-4 border-[#ec4926] pl-6">
                <h3 className="font-['Inter:Bold',sans-serif] font-bold text-[20px] mb-2">Hero Image</h3>
                <p className="text-gray-600 mb-2"><strong>Path:</strong> /images/supersonic-hero.jpg</p>
                <p className="text-gray-600 mb-2"><strong>Type:</strong> CaseStudyHero (Landscape)</p>
                <p className="text-gray-600"><strong>Aspect Ratio:</strong> Fixed height (400px mobile, 500px tablet, 600px desktop)</p>
              </div>
              
              <div className="border-l-4 border-[#ec4926] pl-6">
                <h3 className="font-['Inter:Bold',sans-serif] font-bold text-[20px] mb-2">Core Experience (3 Images)</h3>
                <p className="text-gray-600 mb-2"><strong>Component:</strong> ImageStack (Portrait)</p>
                <p className="text-gray-600 mb-2"><strong>Aspect Ratio:</strong> 780/1688</p>
                <p className="text-gray-600 mb-2"><strong>Max Width:</strong> 390px</p>
                <ul className="text-gray-600 space-y-1 mt-3">
                  <li>• /images/supersonic-core-1.jpg</li>
                  <li>• /images/supersonic-core-2.jpg</li>
                  <li>• /images/supersonic-core-3.jpg</li>
                </ul>
              </div>
              
              <div className="border-l-4 border-[#ec4926] pl-6">
                <h3 className="font-['Inter:Bold',sans-serif] font-bold text-[20px] mb-2">Before/After Images</h3>
                <p className="text-gray-600 mb-2"><strong>Component:</strong> BeforeAfter (Portrait)</p>
                <p className="text-gray-600 mb-2"><strong>Aspect Ratio:</strong> 780/1688</p>
                <p className="text-gray-600 mb-2"><strong>Max Width:</strong> 390px each</p>
                <ul className="text-gray-600 space-y-1 mt-3">
                  <li>• Before: /images/supersonic-before.jpg</li>
                  <li>• After: /images/supersonic-after.jpg</li>
                </ul>
              </div>
              
              <div className="border-l-4 border-[#ec4926] pl-6">
                <h3 className="font-['Inter:Bold',sans-serif] font-bold text-[20px] mb-2">Feature Images (2 Images)</h3>
                <p className="text-gray-600 mb-2"><strong>Component:</strong> FeaturesWithImages (Portrait)</p>
                <p className="text-gray-600 mb-2"><strong>Aspect Ratio:</strong> 780/1688</p>
                <p className="text-gray-600 mb-2"><strong>Max Width:</strong> 390px</p>
                <ul className="text-gray-600 space-y-1 mt-3">
                  <li>• /images/supersonic-feature-1.jpg</li>
                  <li>• /images/supersonic-feature-2.jpg</li>
                </ul>
              </div>
            </div>
          </section>
          
          {/* Parenting Pod */}
          <section className="mb-16">
            <h2 className="font-['Inter:Bold',sans-serif] font-bold text-[32px] md:text-[40px] mb-8 text-[#ec4926]">
              Parenting Pod
            </h2>
            
            <div className="space-y-6">
              <div className="border-l-4 border-[#ec4926] pl-6">
                <h3 className="font-['Inter:Bold',sans-serif] font-bold text-[20px] mb-2">Hero Image</h3>
                <p className="text-gray-600 mb-2"><strong>Path:</strong> /images/parenting-pod-hero.jpg</p>
                <p className="text-gray-600 mb-2"><strong>Type:</strong> CaseStudyHero (Landscape)</p>
                <p className="text-gray-600"><strong>Aspect Ratio:</strong> Fixed height (400px mobile, 500px tablet, 600px desktop)</p>
              </div>
              
              <div className="border-l-4 border-[#ec4926] pl-6">
                <h3 className="font-['Inter:Bold',sans-serif] font-bold text-[20px] mb-2">Core Experience (2 Images)</h3>
                <p className="text-gray-600 mb-2"><strong>Component:</strong> TwoImages (Portrait)</p>
                <p className="text-gray-600 mb-2"><strong>Aspect Ratio:</strong> 780/1688</p>
                <p className="text-gray-600 mb-2"><strong>Max Width:</strong> 390px</p>
                <ul className="text-gray-600 space-y-1 mt-3">
                  <li>• /images/parenting-pod-core-1.jpg</li>
                  <li>• /images/parenting-pod-core-2.jpg</li>
                </ul>
              </div>
              
              <div className="border-l-4 border-[#ec4926] pl-6">
                <h3 className="font-['Inter:Bold',sans-serif] font-bold text-[20px] mb-2">Feature Images (4 Images)</h3>
                <p className="text-gray-600 mb-2"><strong>Component:</strong> ImageStack (Portrait)</p>
                <p className="text-gray-600 mb-2"><strong>Aspect Ratio:</strong> 780/1688</p>
                <p className="text-gray-600 mb-2"><strong>Max Width:</strong> 390px</p>
                <ul className="text-gray-600 space-y-1 mt-3">
                  <li>• /images/parenting-pod-feature-1.jpg</li>
                  <li>• /images/parenting-pod-feature-2.jpg</li>
                  <li>• /images/parenting-pod-feature-3.jpg</li>
                  <li>• /images/parenting-pod-feature-4.jpg</li>
                </ul>
              </div>
              
              <div className="border-l-4 border-[#ec4926] pl-6">
                <h3 className="font-['Inter:Bold',sans-serif] font-bold text-[20px] mb-2">Before/After Images</h3>
                <p className="text-gray-600 mb-2"><strong>Component:</strong> BeforeAfter (Portrait)</p>
                <p className="text-gray-600 mb-2"><strong>Aspect Ratio:</strong> 780/1688</p>
                <p className="text-gray-600 mb-2"><strong>Max Width:</strong> 390px each</p>
                <ul className="text-gray-600 space-y-1 mt-3">
                  <li>• Before: /images/parenting-pod-before.jpg</li>
                  <li>• After: /images/parenting-pod-after.jpg</li>
                </ul>
              </div>
            </div>
          </section>
          
          {/* Arc & Ash */}
          <section className="mb-16">
            <h2 className="font-['Inter:Bold',sans-serif] font-bold text-[32px] md:text-[40px] mb-8 text-[#ec4926]">
              Arc &amp; Ash
            </h2>
            
            <div className="space-y-6">
              <div className="border-l-4 border-[#ec4926] pl-6">
                <h3 className="font-['Inter:Bold',sans-serif] font-bold text-[20px] mb-2">Hero Image</h3>
                <p className="text-gray-600 mb-2"><strong>Path:</strong> /images/arcandash-hero.png</p>
                <p className="text-gray-600 mb-2"><strong>Type:</strong> CaseStudyHero (Landscape)</p>
                <p className="text-gray-600"><strong>Aspect Ratio:</strong> Fixed height (400px mobile, 500px tablet, 600px desktop)</p>
              </div>
              
              <div className="border-l-4 border-[#ec4926] pl-6">
                <h3 className="font-['Inter:Bold',sans-serif] font-bold text-[20px] mb-2">Core Experience (2 Images - Mixed)</h3>
                <p className="text-gray-600 mb-2"><strong>Component:</strong> MixedImages</p>
                <ul className="text-gray-600 space-y-2 mt-3">
                  <li>
                    <strong>Desktop (Landscape):</strong> /images/arcandash-core-1.png
                    <br />
                    <span className="text-sm">Aspect Ratio: 1440/1024 | Max Width: 100%</span>
                  </li>
                  <li>
                    <strong>Mobile (Portrait):</strong> /images/arcandash-core-2.png
                    <br />
                    <span className="text-sm">Aspect Ratio: 780/1688 | Max Width: 390px</span>
                  </li>
                </ul>
              </div>
              
              <div className="border-l-4 border-[#ec4926] pl-6">
                <h3 className="font-['Inter:Bold',sans-serif] font-bold text-[20px] mb-2">Browsing Experience (2 Landscape Images)</h3>
                <p className="text-gray-600 mb-2"><strong>Component:</strong> LandscapeImages (columns=1)</p>
                <p className="text-gray-600 mb-2"><strong>Aspect Ratio:</strong> Natural (auto height)</p>
                <p className="text-gray-600 mb-2"><strong>Max Width:</strong> 900px</p>
                <ul className="text-gray-600 space-y-1 mt-3">
                  <li>• /images/arcandash-browse-1.png</li>
                  <li>• /images/arcandash-browse-2.png</li>
                </ul>
              </div>
              
              <div className="border-l-4 border-[#ec4926] pl-6">
                <h3 className="font-['Inter:Bold',sans-serif] font-bold text-[20px] mb-2">Product Details (3 Landscape Images)</h3>
                <p className="text-gray-600 mb-2"><strong>Component:</strong> LandscapeImages (columns=3)</p>
                <p className="text-gray-600 mb-2"><strong>Aspect Ratio:</strong> Natural (auto height)</p>
                <p className="text-gray-600 mb-2"><strong>Max Width:</strong> 900px container</p>
                <ul className="text-gray-600 space-y-1 mt-3">
                  <li>• /images/arcandash-product-1.png</li>
                  <li>• /images/arcandash-product-2.png</li>
                  <li>• /images/arcandash-product-3.png</li>
                </ul>
              </div>
            </div>
          </section>
          
          {/* Summary Table */}
          <section className="mb-16">
            <h2 className="font-['Inter:Bold',sans-serif] font-bold text-[32px] md:text-[40px] mb-8">
              Image Requirements Summary
            </h2>
            
            <div className="bg-white border-4 border-[#ec4926] rounded-lg p-8">
              <h3 className="font-['Inter:Bold',sans-serif] font-bold text-[24px] mb-6">Portrait Images (Mobile Screens)</h3>
              <ul className="space-y-2 text-gray-600 mb-8">
                <li>• <strong>Aspect Ratio:</strong> 780 × 1688 pixels (or 390 × 844 @1x)</li>
                <li>• <strong>Max Display Width:</strong> 390px on screen</li>
                <li>• <strong>Recommended Export:</strong> 780px width @2x for retina displays</li>
                <li>• <strong>srcSet Support:</strong> Add @2x and @3x versions (1170px, 1560px)</li>
              </ul>
              
              <h3 className="font-['Inter:Bold',sans-serif] font-bold text-[24px] mb-6">Landscape Images (Desktop/Web)</h3>
              <ul className="space-y-2 text-gray-600 mb-8">
                <li>• <strong>Hero Images:</strong> Fixed height containers (object-cover)</li>
                <li>• <strong>Arc & Ash Landscapes:</strong> Natural aspect ratio (auto height)</li>
                <li>• <strong>Mixed Images:</strong> 1440 × 1024 pixels for landscape orientation</li>
              </ul>
              
              <h3 className="font-['Inter:Bold',sans-serif] font-bold text-[24px] mb-6">Total Images Needed</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• <strong>Supersonic:</strong> 8 images (1 hero + 3 core + 2 before/after + 2 features)</li>
                <li>• <strong>Parenting Pod:</strong> 8 images (1 hero + 2 core + 4 features + 2 before/after)</li>
                <li>• <strong>Arc & Ash:</strong> 8 images (1 hero + 2 core + 2 browse + 3 products)</li>
                <li className="pt-4 border-t-2 border-gray-300">
                  <strong>Total:</strong> 24 images across all case studies
                </li>
              </ul>
            </div>
          </section>
        </div>
      </main>
      
      {/* Footer */}
      <Footer onNavigate={onNavigate} isCaseStudy={false} isHomepage={false} />
    </div>
  );
}
