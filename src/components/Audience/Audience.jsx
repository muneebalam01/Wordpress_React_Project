import aud1 from "../../assets/aud-1.png";
import aud2 from "../../assets/aud-2.png";
import aud3 from "../../assets/aud-3.png";

export default function AudienceSegmentsSection() {
  return (
    <section className="bg-gradient-to-r from-[#0b1a2d] via-[#0e2238] to-[#3b1330] py-20 xl:py-32">
      <div className="max-w-[1224px] mx-auto px-[16px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 xl:gap-20 items-start">

          {/* LEFT CONTENT */}
          <div className="lg:col-span-8 space-y-12 xl:space-y-16 text-gray-200">
            <div>
              <h3 className="text-2xl md:text-3xl xl:text-4xl font-semibold text-white mb-3">
                Startups
              </h3>
              <p className="text-base md:text-lg xl:text-xl leading-relaxed text-gray-300 max-w-3xl">
                We provide focused social media strategies for startups. That
                emphasizes quick market entrance and growth. Utilizing audience
                engagement, effective advertising strategies, and data-driven
                content. We start brand-building initiatives that increase
                audience engagement, traffic, and conversions. Having a strong
                social media presence right away is facilitated by this.
              </p>
            </div>

            <div>
              <h3 className="text-2xl md:text-3xl xl:text-4xl font-semibold text-white mb-3">
                SMEs
              </h3>
              <p className="text-base md:text-lg xl:text-xl leading-relaxed text-gray-300 max-w-3xl">
                We assist small and medium-sized businesses in scaling their
                online presence by matching social media marketing methods with
                their goals. Our adaptable, performance-based programs are made
                to boost engagement, expand your social media following, and
                boost conversions. All the while offering data-driven insights
                to direct the expansion of your firm on social media.
              </p>
            </div>

            <div>
              <h3 className="text-2xl md:text-3xl xl:text-4xl font-semibold text-white mb-3">
                Corporates
              </h3>
              <p className="text-base md:text-lg xl:text-xl leading-relaxed text-gray-300 max-w-3xl">
                We develop comprehensive social media strategies that enhance
                international visibility and foster cross-departmental
                collaboration for larger corporations. Our multilingual and
                multi-platform strategy enhances brand awareness and interaction
                across multiple geographical areas. Our comprehensive tactics
                include social media optimization, performance tracking, and
                cross-channel campaigns.
              </p>
            </div>
          </div>

          {/* RIGHT IMAGES */}
          <div className="lg:col-span-4 flex flex-col gap-20 xl:gap-24 items-center lg:items-end">

            {/* Image 1 */}
            <div className="relative w-full max-w-[260px] xl:max-w-[280px]">
              <div className="absolute inset-0 bg-white rounded-2xl rotate-[-4deg]" />
              <img
                src={aud1}
                alt="Startups"
                className="relative w-full rounded-xl border border-white/10 shadow-lg"
              />
            </div>

            {/* Image 2 */}
            <div className="relative w-full max-w-[260px] xl:max-w-[280px]">
              <div className="absolute inset-0 bg-white rounded-2xl rotate-[3deg]" />
              <img
                src={aud2}
                alt="SMEs"
                className="relative w-full rounded-xl border border-white/10 shadow-lg"
              />
            </div>

            {/* Image 3 */}
            <div className="relative w-full max-w-[260px] xl:max-w-[280px]">
              <div className="absolute inset-0 bg-white rounded-2xl rotate-[-3deg]" />
              <img
                src={aud3}
                alt="Corporates"
                className="relative w-full rounded-xl border border-white/10 shadow-lg"
              />
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
