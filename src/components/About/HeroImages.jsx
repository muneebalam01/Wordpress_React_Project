import { useRef } from "react";
import img1 from "../../assets/img-1.png";
import img2 from "../../assets/img-2.png";
import img3 from "../../assets/img-3.png";
import img4 from "../../assets/img-4.png";
import img5 from "../../assets/img-5.png";

// Original 5 images
const images = [img1, img2, img3, img4, img5];

// Duplicate them to make 10
const allImages = [...images, ...images];

export default function HeroImages() {
  const sliderRef = useRef(null);

  // Drag state
  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollLeft = useRef(0);

  // Touch state
  const touchStartX = useRef(0);
  const touchScrollLeft = useRef(0);

  // Mouse events
  const onMouseDown = (e) => {
    isDragging.current = true;
    startX.current = e.pageX - sliderRef.current.offsetLeft;
    scrollLeft.current = sliderRef.current.scrollLeft;
  };

  const onMouseLeave = () => (isDragging.current = false);
  const onMouseUp = () => (isDragging.current = false);

  const onMouseMove = (e) => {
    if (!isDragging.current) return;
    e.preventDefault();
    const x = e.pageX - sliderRef.current.offsetLeft;
    const walk = x - startX.current;
    sliderRef.current.scrollLeft = scrollLeft.current - walk;
  };

  // Touch events for mobile
  const onTouchStart = (e) => {
    touchStartX.current = e.touches[0].pageX - sliderRef.current.offsetLeft;
    touchScrollLeft.current = sliderRef.current.scrollLeft;
  };

  const onTouchMove = (e) => {
    const x = e.touches[0].pageX - sliderRef.current.offsetLeft;
    const walk = x - touchStartX.current;
    sliderRef.current.scrollLeft = touchScrollLeft.current - walk;
  };

  return (
    <div className="relative pb-12">
      <div className="max-w-7xl mx-auto px-4 relative">

        {/* Slider */}
        {/* <div
          ref={sliderRef}
          className="flex gap-4 overflow-x-auto scroll-smooth scrollbar-hide cursor-grab active:cursor-grabbing"
          onMouseDown={onMouseDown}
          onMouseLeave={onMouseLeave}
          onMouseUp={onMouseUp}
          onMouseMove={onMouseMove}
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
        >
          {allImages.map((img, index) => (
            <div
              key={index}
              className="flex-shrink-0 rounded-xl overflow-hidden shadow-lg
                         h-[250px] min-w-full sm:min-w-[240px]" 
            >
              <img
                src={img}
                alt={`Gallery ${index + 1}`}
                className="w-full h-full object-cover hover:scale-105 transition duration-300"
              />
            </div>
          ))}
        </div>
 */}
      </div>
    </div>
  );
}
