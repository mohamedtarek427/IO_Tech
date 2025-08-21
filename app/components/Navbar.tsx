"use client";

import { useState } from "react";
import DropdownMenu from "./DropdownMenu";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";

const navigationItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const servicesDropdownItems = [
  { label: "Web Development", href: "/services/web-development" },
  { label: "Mobile Apps", href: "/services/mobile-apps" },
  { label: "UI/UX Design", href: "/services/ui-ux-design" },
  { label: "Consulting", href: "/services/consulting" },
];

const productsDropdownItems = [
  { label: "Software Solutions", href: "/products/software" },
  { label: "Digital Tools", href: "/products/digital-tools" },
  { label: "Enterprise", href: "/products/enterprise" },
];

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <nav className="bg-white shadow-lg border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <a href="/" className="flex-shrink-0">
              <span className="text-2xl font-bold text-gray-900">IO Tech</span>
            </a>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {/* Regular Navigation Items */}
            {navigationItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-gray-700 hover:text-gray-900 px-3 py-2 text-sm font-medium transition-colors"
              >
                {item.label}
              </a>
            ))}

            {/* Services Dropdown */}
            <DropdownMenu
              trigger="Services"
              items={servicesDropdownItems}
              triggerClassName="text-sm font-medium"
            />

            {/* Products Dropdown */}
            <DropdownMenu
              trigger="Products"
              items={productsDropdownItems}
              triggerClassName="text-sm font-medium"
            />
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={toggleMobileMenu}
              className="text-gray-700 hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? (
                <XMarkIcon className="h-6 w-6" />
              ) : (
                <Bars3Icon className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-gray-200">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {/* Regular Navigation Items */}
              {navigationItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50 transition-colors"
                >
                  {item.label}
                </a>
              ))}

              {/* Mobile Services Dropdown */}
              <div className="px-3 py-2">
                <DropdownMenu
                  trigger="Services"
                  items={servicesDropdownItems}
                  triggerClassName="text-base font-medium w-full justify-start"
                  dropdownClassName="relative w-full mt-1 shadow-none border-0 bg-gray-50"
                />
              </div>

              {/* Mobile Products Dropdown */}
              <div className="px-3 py-2">
                <DropdownMenu
                  trigger="Products"
                  items={productsDropdownItems}
                  triggerClassName="text-base font-medium w-full justify-start"
                  dropdownClassName="relative w-full mt-1 shadow-none border-0 bg-gray-50"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}