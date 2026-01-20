import per from "../../assets/per.png";
import rating from "../../assets/rating.png";
import social from "../../assets/social.png";

export default function AboutWithStats() {
  return (
    <section className="relative w-full py-24 xl:py-32 px-6 overflow-hidden">
      
      {/* SINGLE SHARED BACKGROUND */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#2a1023] via-[#1b2240] to-[#0b0f17]" />

      <div className="relative max-w-[1224px] px-[16px] mx-auto space-y-32">
          <div className="flex flex-col md:flex-row gap-10 xl:gap-12">
          
          {/* LEFT CARD */}
          <div className="flex-1 rounded-2xl border border-white/10 p-8 text-white bg-white/5 backdrop-blur-md">
            <h3 className="text-3xl md:text-[40px] xl:text-5xl font-semibold mb-4">
              Did You Know?
            </h3>

            <p className="text-sm leading-relaxed">
              If you're not appearing on the first page, you are losing clicks,
              leads, and revenue, while your competitors are reaping the
              benefits.
            </p>

            <p className="text-sm mt-4">
              <span className="font-semibold">“Visibility”</span>{" "}
              can be the deciding factor on whether you grow or stagnate. It's
              not something you can afford to brush off.
            </p>
          </div>

          {/* RIGHT IMAGES */}
          <div className="flex-1 flex gap-6 items-center justify-between">
            <img
              src={per}
              alt="93 percent stat"
              className="w-1/2 h-60 object-contain"
            />

            <img
              src={rating}
              alt="200 percent stat"
              className="w-1/2 h-60 object-contain"
            />
          </div>
        </div>
        {/* ================= ABOUT SECTION ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 xl:gap-16 items-center">
          
          {/* LEFT CONTENT */}
          <div className="text-white">
            <h2 className="text-3xl md:text-4xl xl:text-5xl font-bold mb-6">
              About Media Marketing
            </h2>

            <p className="text-white/80 leading-relaxed mb-4 max-w-xl">
              We're not just a media marketing company. We're your unfair
              advantage in the digital world.
              <br /><br />
              At Media Marketing, we combine Norwegian market insight with global
              performance expertise to deliver strategies that go beyond
              visibility; we drive momentum, conversions, and brand loyalty.
            </p>

            <p className="text-white/70 leading-relaxed max-w-xl mb-8">
              From ambitious startups to scaling enterprises, we partner with
              brands that are ready to lead, not follow. We don’t just build
              traffic. We build trust. We build growth. We build what lasts.
            </p>

            <button className="px-6 py-3 rounded-full bg-gradient-to-r from-pink-500 to-orange-400 text-sm font-semibold hover:opacity-90 transition">
              Meet the team behind
            </button>
          </div>

          {/* RIGHT VISUAL CARD */}
         <div className="relative rounded-2xl overflow-hidde border border-white/10">
  <img
    src={social}
    alt="social working together"
    className="w-full h-full object-cover"
  />
</div>

        </div>

        {/* ================= STATS SECTION ================= */}
      

      </div>
    </section>
  );
}
