"use client";

import { useState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import { MdOutlineMailOutline, MdPhone } from "react-icons/md";
import { PiPhoneCallLight } from "react-icons/pi";
export default function OurTeam({ data }: any) {
  console.log("data from team", data);
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % Math.ceil(data.length / 3));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) =>
      prev === 0 ? Math.ceil(data.length / 3) - 1 : prev - 1
    );
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const getVisibleMembers = () => {
    const startIndex = currentSlide * 3;
    return data.slice(startIndex, startIndex + 3);
  };

  // No team members
  if (!data || data.length === 0) {
    return (
      <section id="ourteam" className="py-20 bg-gray-100">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-brown">Our Team</h2>
            <p className="text-xl text-gray-600">No team members found.</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="ourteam" className="py-20 bg-gray-100">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 text-brown">Our Team</h2>
          <p className="text-xl text-gray-600">
            Meet the professionals behind our success
          </p>
        </div>

        <div className="relative">
          {/* Team Members Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {getVisibleMembers().map((item: any, index: number) => (
              <div key={item.id} className=" rounded-lg p-6 text-center">
                <div className="mb-4 bg-brown p-5 m-10">
                  <img
                    // src={item?.image}
                    src={`/assets/person.png`}
                    alt={`${item?.name || "Team member"}`}
                    className="w-50 h-50  object-cover mx-auto border-2 border-gray-200"
                    onError={(e) => {
                      // Fallback to a colored circle with initials if image fails to load
                      const target = e.target as HTMLImageElement;
                      target.style.display = "none";
                      const fallback = document.createElement("div");
                      fallback.className =
                        "w-20 h-20 bg-amber-500 rounded-full flex items-center justify-center mx-auto text-white text-2xl font-bold";
                      fallback.textContent =
                        item?.name?.charAt(0)?.toUpperCase() || "T";
                      target.parentNode?.appendChild(fallback);
                    }}
                  />
                </div>
                <h3 className="text-xl font-semibold text-brown mb-2">
                  {item?.name}
                </h3>
                <p className="text-gray-600 mb-4">{item?.position}</p>

                {/* Contact Information inside each card */}
                <div className="flex justify-center space-x-4">
                  <a
                    href="#"
                    className="flex items-center space-x-1 text-gray-600 hover:text-amber-900 transition-colors"
                  >
                    <FaWhatsapp size={25} className="text-black" />
                  </a>
                  <a
                    href="#"
                    className="flex items-center space-x-1 text-gray-600 hover:text-amber-900 transition-colors"
                  >
                    <PiPhoneCallLight size={25} className="text-black" />
                  </a>
                  <a
                    href="#"
                    className="flex items-center space-x-1 text-gray-600 hover:text-amber-900 transition-colors"
                  >
                    <MdOutlineMailOutline size={25} className="text-black" />
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Arrows */}
          {data.length > 3 && (
            <>
              <button
                onClick={prevSlide}
                className="absolute left-0 top-1/2 transform -translate-y-1/2 text-black cursor-pointer"
              >
                <IoIosArrowBack size={30} />
              </button>
              <button
                onClick={nextSlide}
                className="absolute right-0 top-1/2 transform -translate-y-1/2 text-black cursor-pointer"
              >
                <IoIosArrowForward size={30} />
              </button>
            </>
          )}
        </div>
      </div>
    </section>
  );
}