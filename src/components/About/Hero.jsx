import { useState, useEffect } from "react";
import HeroButtons from "./HeroButtons";

export default function Hero() {
  const [featuredImage, setFeaturedImage] = useState(null);
  const [acfData, setAcfData] = useState({ h1_heading: "", sub_heading: "" });

  useEffect(() => {
    
    fetch("https://sysinn.net/psykiater.no/wp-json/wp/v2/pages/22041?_embed")
      .then((res) => res.json())
      .then((page) => {
   
        const img = page._embedded?.["wp:featuredmedia"]?.[0]?.source_url;
        setFeaturedImage(img);

       
        if (page.acf) {
          setAcfData({
            h1_heading: page.acf.h1_heading || "",
            sub_heading: page.acf.sub_heading || "",
          });
        }
      })
      .catch((err) => console.error("Failed to fetch featured image or ACF:", err));
  }, []);

  return (
    <section className="relative w-full overflow-hidden bg-[#F0EDE1] text-[#1E1E1E]">
     
      <div className="absolute inset-0 z-0 opacity-40 pointer-events-none" />

   
      <div className="relative z-10 max-w-7xl mx-auto px-4 py-16 xl:py-28 flex flex-col-reverse md:flex-row items-center md:items-center gap-8">
        
       
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-3xl md:text-[50px] xl:text-[60px] font-bold leading-tight">
            {acfData.h1_heading || "Loading..."}
          </h1>
          <p className="mt-6 max-w-lg mx-auto md:mx-0 text-[#1E1E1E] lg:text-[17px] md:text-base xl:text-lg">
            {acfData.sub_heading || "Loading..."}
          </p>
          <div className="mt-6">
            <HeroButtons />
          </div>
        </div>

       
        <div className="flex-1 flex justify-center md:justify-end">
          {featuredImage ? (
            <img
              src={featuredImage}
              alt="Homepage Featured"
              className="w-full max-w-md object-cover rounded-lg shadow-lg"
            />
          ) : (
            <div className="w-full max-w-md h-64 bg-gray-200 animate-pulse rounded-lg"></div>
          )}
        </div>
      </div>
    </section>
  );
}
