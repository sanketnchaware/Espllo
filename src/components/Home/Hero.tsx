import Image from "next/image";
import React from "react";

const Hero = () => {
  return (
    <section className="flex border h-screen items-center justify-between">
      {/* Left Div */}
      <div className="relative w-5/12 h-full overflow-hidden bg-gray-200">
        <Image
          src="https://images.pexels.com/photos/1128797/pexels-photo-1128797.jpeg"
          alt="flowers"
          fill
          className="object-cover"
        />
      </div>

      {/* Right Div */}
      <div className="w-7/12 h-full flex flex-col justify-center gap-6 p-8">
        <h1>
          Always cool and soothe <br /> your feelings available <br /> in a
          variety of candle
        </h1>
        <button className="py-2 w-56 px-6 rounded-full border border-gray-700 hover:bg-gray-100">
          DISCOVER PRODUCTS
        </button>
      </div>
    </section>
  );
};

export default Hero;
