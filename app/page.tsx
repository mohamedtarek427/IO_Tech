"use client";

import bg from "@/public/assets/image1.png";
import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import OurTeam from "./components/OurTeam";
import ClientTestimonials from "./components/ClientTestimonials";
import Footer from "./components/Footer";
import { IoIosArrowBack } from "react-icons/io";
import { useAppDispatch, useAppSelector } from "./lib/hooks";
import { fetchGlobalData } from "./lib/slices/globalSlice";

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const dispatch = useAppDispatch();
  const {
    data: globalState,
    loading,
    error,
  } = useAppSelector((state) => state.global);

  const slides = [
    {
      title: "Lorem Ipsum",
      description:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.",
      buttonText: "Read More",
    },
    {
      title: "Modern Solutions",
      description:
        "We provide cutting-edge solutions for modern businesses. Our innovative approach helps companies stay ahead in today's competitive market.",
      buttonText: "Learn More",
    },
    {
      title: "Expert Team",
      description:
        "Our experienced team of professionals is dedicated to delivering exceptional results. We combine creativity with technical expertise.",
      buttonText: "Meet Our Team",
    },
    {
      title: "Quality Service",
      description:
        "Quality is at the heart of everything we do. We strive for excellence in every project and client interaction.",
      buttonText: "Our Services",
    },
    {
      title: "Future Ready",
      description:
        "Stay ahead of the curve with our forward-thinking solutions. We help businesses prepare for tomorrow's challenges.",
      buttonText: "Get Started",
    },
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  // Auto-play functionality
  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(interval);
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") {
        prevSlide();
      } else if (event.key === "ArrowRight") {
        nextSlide();
      }
    };

    window.addEventListener("keydown", handleKeyPress);
    return () => window.removeEventListener("keydown", handleKeyPress);
  }, []);

  useEffect(() => {
    dispatch(fetchGlobalData());
  }, [dispatch]);

  console.log("globalState");
  console.log("globalState", globalState);
  console.log("Loading:", loading);
  console.log("Error:", error);

  return (
    <div
      className="min-h-screen bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${bg.src})` }}
    >
      {/* Dark overlay for better   readability */}

      {/* Navigation Bar */}
      <div className="z-50">
        <Navbar />
      </div>
      {/* Main Content Area */}
      <div
        className="relative  z-10 flex items-center justify-around 
      px-8 py-20 min-h-[calc(100vh-80px)]"
      >
        {/* Left Content Section */}
        <div className="flex items-start space-x-20">
          {/* Navigation Arrows and Pagination */}
          <div className="flex flex-col items-center justify-between space-y-4">
            <button
              onClick={prevSlide}
              className="text-white  text-2xl font-bold
               hover:text-gray-300 transition-colors hover:scale-110  mb-20"
            >
              <IoIosArrowBack size={25} />
            </button>
            <div className="flex flex-col space-y-3">
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentSlide
                      ? "bg-white scale-125"
                      : "border border-white hover:bg-white/50"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Text Content */}
          <div className="max-w-lg text-white">
            <h1 className="text-5xl font-bold mb-6 transition-all duration-500">
              {slides[currentSlide].title}
            </h1>
            <p className="text-lg leading-relaxed mb-8 opacity-90 transition-all duration-500">
              {slides[currentSlide].description}
            </p>
            <button className="bg-white text-gray-800 mt-6 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105">
              {slides[currentSlide].buttonText}
            </button>
          </div>
        </div>

        {/* Right Portrait Image */}
        <div className="flex-shrink-0 z-10">
          <div className="w-80 h-80 rounded-lg overflow-hidden shadow-2xl">
            {/* Placeholder for portrait image - you can replace this with an actual image */}
            <div className="w-full h-full bg-brown flex items-center justify-center">
              <div className="text-center text-amber-100">
                <img
                  src={`/assets/person.png`}
                  alt={`Team member`}
                  className=" object-cover mx-auto"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Our Team Section */}
      <OurTeam data={globalState?.data?.ourTeam} />

      {/* Client Testimonials Section */}
      <ClientTestimonials />

      {/* Footer */}
      <div className="mt-4">
        <Footer />
      </div>
    </div>
  );
}
