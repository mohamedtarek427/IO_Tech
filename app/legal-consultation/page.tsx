"use client";

import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { MdOutlineKeyboardArrowLeft } from "react-icons/md";

export default function LegalConsultationPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Back Button */}
      <div className="container mx-auto px-4 py-6">
        <div className="max-w-4xl mx-auto cursor-pointer flex items-center">
          <button
            onClick={() => (window.location.href = "/")}
            className="flex items-center space-x-2 cursor-pointer text-brown transition-colors font-medium"
          >
            <MdOutlineKeyboardArrowLeft size={35} />

            <span className="text-lg">Back</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          {/* Main Title */}
          <h1 className="text-4xl font-bold text-black mb-8 text-start">
            Legal Consultation Services
          </h1>

          {/* Introductory Paragraph */}
          <p className="text-lg text-gray-700 mb-12 leading-relaxed text-start">
            Law Firm is one of the leading legal offices that offer exceptional
            advisory services for both individuals and companies. Our mission is
            to provide comprehensive and specialized legal support to meet Our
            clients' needs and offer the best legal solutions in various cases
            and legal fields, we provide our legal consultations services as a
            follow:
          </p>

          {/* General Legal Consultations */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              General Legal Consultations
            </h2>
            <div className="flex items-start space-x-3">
              <div className="w-3 h-3 bg-brown mt-3 flex-shrink-0"></div>
              <p className="text-gray-700 leading-relaxed">
                At Law Firm, we provide comprehensive legal consultations
                covering all legal aspects that our clients may encounter in
                their daily lives or business activities. Our goal is to offer
                accurate legal advice based on a deep understanding of local and
                international laws.
              </p>
            </div>
          </div>

          {/* Corporate Legal Consultations */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              Corporate Legal Consultations
            </h2>
            <div className="flex items-start space-x-3">
              <div className="w-3 h-3 bg-brown mt-3 flex-shrink-0"></div>
              <p className="text-gray-700 leading-relaxed mb-4">
                We at the Law Firm understand the importance of legal
                consultations for companies in building and enhancing their
                businesses.
              </p>
            </div>

            <h3 className="text-lg font-semibold text-gray-800 mb-3 ml-6">
              Our advisory services about:
            </h3>
            <div className="ml-6 space-y-2">
              <div className="flex items-start space-x-3">
                <span className="text-gray-700">-</span>
                <span className="text-gray-700">
                  Establishing and registering companies.
                </span>
              </div>
              <div className="flex items-start space-x-3">
                <span className="text-gray-700">-</span>
                <span className="text-gray-700">
                  All kinds of contracts and agreements.
                </span>
              </div>
              <div className="flex items-start space-x-3">
                <span className="text-gray-700">-</span>
                <span className="text-gray-700">Commercial disputes.</span>
              </div>
              <div className="flex items-start space-x-3">
                <span className="text-gray-700">-</span>
                <span className="text-gray-700">
                  Compliance with local and international laws and regulations.
                </span>
              </div>
            </div>
          </div>

          {/* Individual Legal Consultations */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              Individual Legal Consultations
            </h2>
            <div className="flex items-start space-x-3">
              <div className="w-3 h-3 bg-brown mt-3 flex-shrink-0"></div>
              <p className="text-gray-700 leading-relaxed mb-4">
                Law Firm offers customized advisory services for individuals,
                including:
              </p>
            </div>

            <div className="ml-6 space-y-2">
              <div className="flex items-start space-x-3">
                <span className="text-gray-700">-</span>
                <span className="text-gray-700">
                  Family issues such as divorce, alimony, and custody.
                </span>
              </div>
              <div className="flex items-start space-x-3">
                <span className="text-gray-700">-</span>
                <span className="text-gray-700">
                  Real estate matters like buying, selling, and renting
                  properties.
                </span>
              </div>
              <div className="flex items-start space-x-3">
                <span className="text-gray-700">-</span>
                <span className="text-gray-700">
                  Employment issues such as hiring and wrongful termination.
                </span>
              </div>
              <div className="flex items-start space-x-3">
                <span className="text-gray-700">-</span>
                <span className="text-gray-700">
                  Criminal cases and defending personal rights.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
