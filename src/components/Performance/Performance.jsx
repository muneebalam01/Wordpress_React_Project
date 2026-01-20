import mobile from "../../assets/mobile.png";

export default function PerformanceMarketingSection() {
  return (
    <section className="bg-[#0b0f14] py-20 xl:py-32">
      <div className="max-w-[1224px] mx-auto px-[16px]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 xl:gap-16 items-center">
          
          {/* LEFT: Image (entire red-circled area is ONE image) */}
          <div className="flex justify-center">
            <img
              src={mobile}
              alt="Social Media Marketing Illustration"
              className="max-w-full h-auto"
            />
          </div>

          {/* RIGHT: Green content box (NOT a border) */}
          <div>
            <h2 className="text-3xl md:text-4xl xl:text-[40px] font-bold text-white mb-4">
              Performance Marketing Starts With a 360° Approach
            </h2>

            <p className="text-gray-300 mb-6 leading-relaxed text-sm md:text-base xl:text-lg">
              We don’t believe in fluff. We believe in data-driven storytelling
              that connects with your audience and drives conversions through
              social media platforms.
            </p>

            <ul className="space-y-3 text-gray-200 text-sm md:text-base xl:text-lg">
              <li className="flex items-start gap-2">
                <span className="text-white">•</span>
                Content That Resonates
              </li>
              <li className="flex items-start gap-2">
                <span className="text-white">•</span>
                Targeted Social Media Campaigns
              </li>
              <li className="flex items-start gap-2">
                <span className="text-white">•</span>
                Enhanced Social Media Experience
              </li>
              <li className="flex items-start gap-2">
                <span className="text-white">•</span>
                Audience Engagement & Community Building
              </li>
              <li className="flex items-start gap-2">
                <span className="text-white">•</span>
                Analytics & Performance Tracking
              </li>
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
}
