import { useState, useEffect } from "react";
import HeroButtons from "./HeroButtons";

export default function Hero({ pageId }) {
  const [featuredImage, setFeaturedImage] = useState("");
  const [acfData, setAcfData] = useState({
    h1_heading: "",
    sub_heading: "",
  });

  useEffect(() => {
    if (!pageId) return;

    fetch(`https://sysinn.net/psykiater.no/wp-json/wp/v2/pages/${pageId}?_embed`)
      .then((res) => res.json())
      .then((page) => {
        setFeaturedImage(
          page._embedded?.["wp:featuredmedia"]?.[0]?.source_url || ""
        );

        setAcfData({
          h1_heading: page.acf?.h1_heading || "",
          sub_heading: page.acf?.sub_heading || "",
        });
      })
      .catch((err) =>
        console.error("Hero API fetch failed:", err)
      );
  }, [pageId]);

  return (
    <section className="relative w-full overflow-hidden bg-[#F0EDE1] text-[#1E1E1E]">
      <div className="absolute inset-0 z-0 opacity-40 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 py-16 xl:py-28 flex flex-col-reverse md:flex-row items-center gap-8">
        
        {/* Text */}
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-3xl md:text-[50px] xl:text-[60px] font-bold leading-tight">
            {acfData.h1_heading}
          </h1>

          <p className="mt-6 max-w-lg mx-auto md:mx-0 lg:text-[17px] md:text-base xl:text-lg">
            {acfData.sub_heading}
          </p>

          <div className="mt-6">
            <HeroButtons />
          </div>
        </div>

        {/* Image */}
        <div className="flex-1 flex justify-center md:justify-end">
          {featuredImage && (
            <img
              src={featuredImage}
              alt="Hero featured"
              className="w-full max-w-md object-cover rounded-lg shadow-lg"
              loading="eager"
            />
          )}
        </div>
      </div>
    </section>
  );
}
