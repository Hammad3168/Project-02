import React, { useState, useEffect } from "react";

const images = [
  "https://i.pinimg.com/1200x/4e/f1/6f/4ef16fe0fea3f5d8f2eff1a6d289e31f.jpg",
  "https://i.pinimg.com/1200x/dd/82/95/dd829506ef10cf309686a4427abf3ac3.jpg",
  "https://i.pinimg.com/1200x/ef/34/8e/ef348e9dae8873fb90360f3fadfb15b8.jpg",
  "https://i.pinimg.com/1200x/4c/fc/d1/4cfcd13a3a7ea283e49096b3cbbcfe09.jpg",
];

const HeroSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Automatic Slide ka Logic (3 seconds)
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full h-56 sm:h-64 xl:h-80  2xl:h-96 overflow-hidden rounded-lg">
      {/* Slides Container */}
      <div
        className="flex transition-transform duration-700 ease-in-out h-full"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {images.map((img, index) => (
          <div key={index} className="min-w-full h-full">
            <img
              src={img}
              className="w-full h-full object-fit"
              alt={`Slide ${index}`}
            />
          </div>
        ))}
      </div>

      {/* Dots (Indicators) */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex space-x-3">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-3 h-3 rounded-full ${index === currentIndex ? "bg-white" : "bg-white/50"}`}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroSlider;

// <img
//           src="https://flowbite.com/docs/images/carousel/carousel-1.svg"
//           alt="..."
//         />
//         <img
//           src="https://flowbite.com/docs/images/carousel/carousel-2.svg"
//           alt="..."
//         />
//         <img
//           src="https://images.unsplash.com/photo-1587829741301-dc798b83add3"
//           alt="..."
//         />
//         <img
//           src="https://flowbite.com/docs/images/carousel/carousel-4.svg"
//           alt="..."
//         />
//         <img
//           src="https://i.pinimg.com/1200x/5f/a4/ef/5fa4efe5959da0b65124d05b312cb6eb.jpg"
//           alt="..."
//         />
