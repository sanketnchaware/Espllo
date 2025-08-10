import { PlusCircle, PlusCircleIcon, ShoppingBag } from "lucide-react";
import Image from "next/image";
import React from "react";

const Trending = () => {
  const products = [
    {
      id: 1,
      title: "Pink Flowers",
      price: "$15",
      image:
        "https://images.pexels.com/photos/1128797/pexels-photo-1128797.jpeg",
    },
    {
      id: 2,
      title: "Yellow Flowers",
      price: "$20",
      image: "https://images.pexels.com/photos/712876/pexels-photo-712876.jpeg",
    },
    {
      id: 3,
      title: "Red Roses",
      price: "$25",
      image:
        "https://images.pexels.com/photos/1128797/pexels-photo-1128797.jpeg",
    },
    {
      id: 4,
      title: "Yellow Flowers",
      price: "$20",
      image: "https://images.pexels.com/photos/712876/pexels-photo-712876.jpeg",
    },
  ];
  return (
    <div className="flex flex-col w-10/12 gap-10 py-10 m-auto border min-h-screen items-center justify-center">
      <div className="text-center w-full ">
        <h3 className="text-2xl font-bold">TRENDING</h3>
        <p className="mb-8 text-gray-600">Shop our popular candle products</p>
      </div>
      <div className="grid grid-cols-4 w-full gap-6">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-lg shadow-lg overflow-hidden"
          >
            <div className="relative w-full h-[200px]">
              <Image
                src={product.image}
                alt={product.title}
                fill
                className="object-cover"
              />
            </div>
            <div className="p-4 space-y-2">
              <div className=" flex items-center justify-between">
                <p className=" font-semibold">{product.title}</p>
                <p className="text-gray-500">{product.price}</p>
              </div>
              <p className="text-sm">Cake Smell</p>
              <button className="py-2 px-6 mt-4 w-full  flex items-center gap-2 justify-center rounded-full border">
                ADD TO CART <PlusCircleIcon />
              </button>
            </div>
          </div>
        ))}
      </div>
      <div className="relative w-full h-[250px] bg-gray-100">
        {/* Background Image */}
        <Image
          src="https://images.pexels.com/photos/712876/pexels-photo-712876.jpeg"
          alt="Candle"
          fill
          className="object-cover"
        />

        {/* Left overlay content */}
        <div className="absolute left-0 top-0 h-full flex items-center px-8 bg-black/40">
          <div className="text-white">
            <span className="bg-black text-white text-2xl font-bold px-2 py-1">
              35%
            </span>{" "}
            <span className="text-2xl font-bold">OFF</span>
            <p className="mt-2 text-sm text-gray-200">
              Make the most of your <br /> #scandlexperience
            </p>
          </div>
        </div>
      </div>
      <button className="py-2 px-6 mt-4   flex items-center gap-2 justify-center rounded-full border">
        SHOW MORE
      </button>
    </div>
  );
};

export default Trending;
