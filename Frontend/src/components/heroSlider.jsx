import React, { useState, useEffect } from "react";

const images = [
  "https://images.unsplash.com/photo-1521334884684-d80222895322?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1463107971871-fbac9ddb920f?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1600&q=80",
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
              className="w-full h-full object-cover"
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
