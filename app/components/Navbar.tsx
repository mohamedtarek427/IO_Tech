"use client";

import Link from "next/link";
import { useState, useRef, useEffect } from "react";

export default function Navbar() {
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsServicesOpen(false);
      }
    };

    if (isServicesOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isServicesOpen]);

  const handleLinkClick = () => {
    console.log("Link clicked - navigating to legal consultation");
  };

  return (
    <nav className="relative z-50 flex justify-around items-center px-8 py-6 text-white/90">
      <div className="flex justify-center space-x-8 text-sm font-medium">
        <a href="#" className="hover:text-gray-300 transition-colors">
          Home
        </a>
        <a href="#" className="hover:text-gray-300 transition-colors">
          About us
        </a>

        {/* Services wrapper */}
        <div className="relative" ref={dropdownRef}>
          {/* Button */}
          <button
            onClick={() => setIsServicesOpen((prev) => !prev)}
            className="hover:text-gray-300 transition-colors flex items-center"
          >
            Services
            <svg
              className={`w-4 h-4 ml-1 transition-transform ${
                isServicesOpen ? "rotate-180" : ""
              }`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>

          {/* Dropdown */}
          {isServicesOpen && (
            <div className="absolute top-full left-0 mt-2 w-[800px] bg-amber-900 rounded-lg shadow-2xl transition-all duration-200 transform origin-top z-50">
              <div className="p-8">
                <div className="grid grid-cols-4 gap-8">
                  {/* Column 1 */}
                  <div className="space-y-4">
                    <h3
                      onClick={handleLinkClick}
                      className="text-white font-semibold text-lg mb-4 cursor-pointer hover:text-amber-200 transition-colors"
                    >
                      Legal Services
                    </h3>
                    <ul className="space-y-3">
                      <li onClick={() => console.log("xxx")}>
                        <Link
                          href="/legal-consultation"
                          // onClick={handleLinkClick}
                          className="text-amber-100 hover:text-white transition-colors text-sm block"
                        >
                          Legal Consultation Services
                        </Link>
                      </li>
                      <li>
                        <a
                          href="#"
                          className="text-amber-100 hover:text-white text-sm"
                        >
                          Foreign Investment Services
                        </a>
                      </li>
                      <li>
                        <a
                          href="#"
                          className="text-amber-100 hover:text-white text-sm"
                        >
                          Contracts
                        </a>
                      </li>
                      <li>
                        <a
                          href="#"
                          className="text-amber-100 hover:text-white text-sm"
                        >
                          Notarization
                        </a>
                      </li>
                      <li>
                        <a
                          href="#"
                          className="text-amber-100 hover:text-white text-sm"
                        >
                          Insurance
                        </a>
                      </li>
                    </ul>
                    <button className="mt-6 w-full bg-white text-amber-900 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-100 transition-colors">
                      Read more
                    </button>
                  </div>

                  {/* Column 2 */}
                  <div className="space-y-4">
                    <h3 className="text-white font-semibold text-lg mb-4">
                      Legal Defense
                    </h3>
                    <ul className="space-y-3">
                      <li>
                        <a
                          href="#"
                          className="text-amber-100 hover:text-white text-sm"
                        >
                          Legal Representation
                        </a>
                      </li>
                      <li>
                        <a
                          href="#"
                          className="text-amber-100 hover:text-white text-sm"
                        >
                          Banks & Finance
                        </a>
                      </li>
                      <li>
                        <a
                          href="#"
                          className="text-amber-100 hover:text-white text-sm"
                        >
                          Corporate Governance
                        </a>
                      </li>
                      <li>
                        <a
                          href="#"
                          className="text-amber-100 hover:text-white text-sm"
                        >
                          Companies Liquidation
                        </a>
                      </li>
                      <li>
                        <a
                          href="#"
                          className="text-amber-100 hover:text-white text-sm"
                        >
                          Internal Regulations
                        </a>
                      </li>
                    </ul>
                  </div>

                  {/* Column 3 */}
                  <div className="space-y-4">
                    <h3 className="text-white font-semibold text-lg mb-4">
                      Corporate Services
                    </h3>
                    <ul className="space-y-3">
                      <li>
                        <a
                          href="#"
                          className="text-amber-100 hover:text-white text-sm"
                        >
                          Services for Companies
                        </a>
                      </li>
                      <li>
                        <a
                          href="#"
                          className="text-amber-100 hover:text-white text-sm"
                        >
                          Arbitration
                        </a>
                      </li>
                      <li>
                        <a
                          href="#"
                          className="text-amber-100 hover:text-white text-sm"
                        >
                          Intellectual Property
                        </a>
                      </li>
                      <li>
                        <a
                          href="#"
                          className="text-amber-100 hover:text-white text-sm"
                        >
                          Restructuring
                        </a>
                      </li>
                    </ul>
                  </div>

                  {/* Column 4 */}
                  <div className="space-y-4">
                    <h3 className="text-white font-semibold text-lg mb-4">
                      Business Services
                    </h3>
                    <ul className="space-y-3">
                      <li>
                        <a
                          href="#"
                          className="text-amber-100 hover:text-white text-sm"
                        >
                          Establishing Companies
                        </a>
                      </li>
                      <li>
                        <a
                          href="#"
                          className="text-amber-100 hover:text-white text-sm"
                        >
                          Commercial Agencies
                        </a>
                      </li>
                      <li>
                        <a
                          href="#"
                          className="text-amber-100 hover:text-white text-sm"
                        >
                          Supporting Vision 2030
                        </a>
                      </li>
                      <li>
                        <a
                          href="#"
                          className="text-amber-100 hover:text-white text-sm"
                        >
                          Estates
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        <a href="#" className="hover:text-gray-300 transition-colors">
          Blog
        </a>
        <a href="#ourteam" className="hover:text-gray-300 transition-colors">
          Our Team
        </a>
        <a href="#" className="hover:text-gray-300 transition-colors">
          Contacts us
        </a>
      </div>

      <div className="flex items-center space-x-10">
        <button className="text-white hover:text-gray-300 transition-colors">
          <svg
            className="w-7 h-7"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </button>
        <button className="border border-white px-6 py-3 rounded-lg text-sm hover:bg-white hover:text-black transition-colors">
          Book Appointment
        </button>
      </div>
    </nav>
  );
}
