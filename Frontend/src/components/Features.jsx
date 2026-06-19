import React from "react";
import { TbClock24 } from "react-icons/tb";
import { LiaShippingFastSolid } from "react-icons/lia";
import { RiMoneyDollarCircleLine } from "react-icons/ri";

function Features() {
  return (
    <div className="container mx-auto mt-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 divide-y-0 md:divide-y-0 md:divide-x divide-gray-400 ">
        {/* Free Shipping Block */}
        <div className="flex flex-col items-center text-center p-4">
          <div className="mb-4">
            <LiaShippingFastSolid size={35} className="text-gray-800" />
          </div>
          <h3 className="font-inter font-bold text-lg mb-2">Free Shipping</h3>
          <p className="text-gray-600 text-sm leading-relaxed">
            Free delivery on all orders over Rs.5000
          </p>
        </div>

        {/* Support 24/7 Block */}
        <div className="flex flex-col items-center text-center p-4">
          <div className="mb-4">
            <TbClock24 size={35} className="text-gray-800" />
          </div>
          <h3 className="font-inter font-bold text-lg mb-2">Support 24/7</h3>
          <p className="text-gray-600 text-sm leading-relaxed">
            Contact us 24 hours a day, 7 days a week
          </p>
        </div>

        {/* Money Return Block */}
        <div className="flex flex-col items-center text-center p-4">
          <div className="mb-4">
            <RiMoneyDollarCircleLine size={35} className="text-gray-800" />
          </div>
          <h3 className="font-inter font-bold text-lg mb-2">Money Return</h3>
          <p className="text-gray-600 text-sm leading-relaxed">
            30 days for free return under any condition
          </p>
        </div>
      </div>
      <div className="text-center mt-8 flex flex-col items-center justify-center">
        <p className="text-[20px] sm:text-2xl lg:text-3xl font-inter font-bold">
          New Arrivals
        </p>
        <div className="w-20 sm:w-30 bg-sky-950 h-[3px] rounded-full mt-1 "></div>
        <p className="text-sm sm:text-lg">
          Here is our Latest and Trending items
        </p>
      </div>
    </div>
  );
}

export default Features;
