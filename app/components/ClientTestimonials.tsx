"use client";

import { useState } from "react";
import { IoIosArrowRoundBack, IoIosArrowRoundForward } from "react-icons/io";

export default function ClientTestimonials() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      name: "Mohammed Saif",
      title: "CEO/Company",
      photo: "/api/placeholder/300/300",
      text: "With the help of the hospitable staff of Al Safar and Partners I was able to get my work done without any hassle. The help I received helped me a great deal to overcome the issues that I faced. I was always updated about my case and my queries never went unanswered.",
    },
    {
      name: "Sarah Al-Rashid",
      title: "Legal Director",
      photo: "/api/placeholder/300/300",
      text: "The team at Al Safar and Partners demonstrated exceptional expertise in handling our complex legal matters. Their attention to detail and professional approach made all the difference in achieving successful outcomes for our company.",
    },
    {
      name: "Ahmed Hassan",
      title: "Business Owner",
      photo: "/api/placeholder/300/300",
      text: "I've been working with Al Safar and Partners for over 5 years now. Their commitment to excellence and deep understanding of both local and international business law has been invaluable to our growth and success.",
    },
  ];

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  return (
    <section className="py-20 bg-brown">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header Section */}
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            What our clients are saying
          </h2>
          <p className="text-lg text-white/50 max-w-3xl leading-relaxed">
            Our clients range from individual investors, to local, international
            as well as fortune 500 companies. Our clients range from individual
            investors, to local, international as well as fortune 500 companies.
          </p>
        </div>

        {/* Testimonial Content */}
        <div className="relative">
          <div className="flex flex-col lg:flex-row items-center lg:items-start gap-12">
            {/* Client Photo */}
            <div className="flex-shrink-0">
              <div className="w-80 h-80 rounded-lg overflow-hidden shadow-2xl">
                <div className="w-80 h-80 rounded-lg overflow-hidden shadow-2xl">
                  {/* Placeholder for portrait image - you can replace this with an actual image */}
                  <div className="w-full h-full bg-[#643F2E] flex items-center justify-center">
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

            {/* Testimonial Text */}
            <div className="flex-1 text-center lg:text-left">
              <blockquote className="text-xl text-white/50 leading-relaxed mb-8 max-w-3xl">
                "{testimonials[currentTestimonial].text}"
              </blockquote>

              <div className="text-white">
                <h4 className="text-2xl font-bold mb-2">
                  {testimonials[currentTestimonial].name}
                </h4>
                <p className="text-lg opacity-90 text-white/90">
                  {testimonials[currentTestimonial].title}
                </p>
              </div>
            </div>
          </div>

          {/* Navigation Arrows */}
          <div className="flex justify-center lg:justify-end mt-12 space-x-4">
            <button
              onClick={prevTestimonial}
              className="w-14 h-14 bg-white/10 rounded-full flex items-center justify-center cursor-pointer
                             hover:bg-gray-200 transition-colors shadow-lg text-white hover:text-black"
            >
              <IoIosArrowRoundBack size={30} />
            </button>

            <button
              onClick={nextTestimonial}
              className="w-14 h-14 bg-white rounded-full flex items-center justify-center
               hover:bg-gray-100 transition-colors shadow-lg text-black cursor-pointer"
            >
              <IoIosArrowRoundForward size={30} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
