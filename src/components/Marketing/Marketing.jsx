import platformImg from "../../assets/flower.png";
import growthImg from "../../assets/illu.png";
import analyticsImg from "../../assets/perform.png";

export default function SocialMediaMarketing() {
  return (
    <section className="relative w-full py-24 xl:py-32 px-6 overflow-hidden">
  
      <div className="absolute inset-0 bg-gradient-to-br from-[#0b0f17] via-[#141a2e] to-[#0b0f17]" />

      <div className="relative max-w-[1224px] px-[16px] mx-auto">
        
        <h2 className="text-white text-3xl md:text-4xl xl:text-5xl font-bold mb-6">
          What Is Social Media Marketing?
        </h2>

        <p className="text-white/70 max-w-4xl mb-14 leading-relaxed">
          At the forefront of promoting brand expansion and interaction in the
          digital era is social media marketing. According to us, a strategy is
          the thread that connects your brand to new audiences and solidifies
          its standing with existing fans. A performance-driven social media
          plan that yields measurable, observable results is created by Media
          Marketing through data-driven insights, creative execution, and
          ongoing development.
        </p>

        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 xl:gap-12">
          
          
          <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-6">
            <h3 className="bg-gradient-to-r from-[#E1306C] to-[#F77737] bg-clip-text text-transparent font-semibold mb-3">
              Platform Selection & Content Strategy
            </h3>

            <p className="text-white/70 text-sm mb-6">
              We pick the best social media channels for your brand and create
              content that appeals to your target market. We make sure that
              every post on Facebook, Instagram, LinkedIn, Twitter, and TikTok
              speaks to the demands of your followers and is in line with the
              objectives of your firm.
            </p>

            <img
              src={platformImg}
              alt="Platform strategy"
              className="w-full rounded-xl object-cover"
            />
          </div>

         
          <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-6">
              <h3 className="bg-gradient-to-r from-[#E1306C] to-[#F77737] bg-clip-text text-transparent font-semibold mb-3">
                Audience Engagement & Growth
              </h3>

            <p className="text-white/70 text-sm mb-6">
              Our approach is more about creating a community than it is about
              publishing material. We build relationships and loyalty with your
              audience by interacting with them through interactive posts,
              direct messages, and comments. We strive to develop your community
              and broaden your audience.
            </p>

            <img
              src={growthImg}
              alt="Audience growth"
              className="w-full rounded-xl object-cover"
            />
          </div>

          
          <div className="md:col-span-2 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-6 flex flex-col md:flex-row gap-8 items-center">
            
          
            <div className="flex-1">
              <h3 className="bg-gradient-to-r from-[#E1306C] to-[#F77737] bg-clip-text text-transparent font-semibold mb-3">
                Analytics & Performance Optimization
              </h3>

              <p className="text-white/70 text-sm max-w-xl">
                Through advanced analytics, we monitor the performance of each
                post, campaign, and platform to optimize results. From
                engagement rates to click-throughs and conversions, we use this
                data to refine your strategy, ensuring that every step
                maximizes impact and drives tangible business growth.
              </p>
            </div>

           
            <div className="flex-1">
              <img
                src={analyticsImg}
                alt="Analytics dashboard"
                className="w-full rounded-xl object-cover"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
