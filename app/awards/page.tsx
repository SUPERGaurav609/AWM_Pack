"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import SearchModal from "../../components/SearchModal";
import ContactModal from "../../components/ContactModal";
import {
  Award,
  CheckCircle2,
  ExternalLink,
  ChevronRight,
  Leaf,
  ArrowRight,
} from "lucide-react";

export default function AwardsPage() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [contactTopic, setContactTopic] = useState("CSR & Sustainability Inquiries");
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#002b49] selection:bg-blue-100 selection:text-[#003366]">
      <Header
        onOpenSearch={() => setSearchOpen(true)}
        onOpenContact={() => {
          setContactTopic("CSR & Awards Inquiries");
          setContactOpen(true);
        }}
      />

      <main className="flex-1">
        {/* =========================================================================
            AWARDS & CSR HERO
            ========================================================================= */}
        <section className="relative w-full h-[340px] sm:h-[400px] lg:h-[440px] overflow-hidden bg-[#001424]">
          <Image
            src="/qatar-csr-award.jpg"
            alt="AWMPACK Qatar CSR Summit 2023 Environmental Award"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center brightness-90"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#001424]/95 via-[#001c33]/80 to-[#002b49]/50" />

          <div className="absolute inset-0 flex items-center">
            <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
              <div className="max-w-3xl space-y-3.5">
                <div className="flex items-center space-x-2 text-xs font-semibold text-blue-200">
                  <Link href="/" className="hover:text-white transition-colors">
                    Home
                  </Link>
                  <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
                  <Link href="/about" className="hover:text-white transition-colors">
                    About Us
                  </Link>
                  <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
                  <span className="text-[#0099e5] font-bold">CSR &amp; Awards</span>
                </div>

                <div className="inline-flex items-center space-x-2 bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-[11px] sm:text-xs font-bold uppercase tracking-wider px-3.5 py-1 rounded-full backdrop-blur-md">
                  <Award className="w-3.5 h-3.5" />
                  <span>Qatar CSR Summit 2023 • Environmental Award 🇶🇦</span>
                </div>

                <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
                  CSR Awards &amp; Environmental Partnerships
                </h1>

                <p className="text-xs sm:text-sm text-gray-200 max-w-2xl leading-relaxed">
                  Al Waad Manufacturing Packaging Company (AWMPC) is honored for leading circular wood waste management and public environmental recycling awareness across the State of Qatar.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            QATAR CSR & AWARD RECOGNITION — Corporate Social Responsibility
            ========================================================================= */}
        <section className="py-20 bg-white border-b border-gray-100" id="csr">
          <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              {/* Left — Official Qatar CSR Award Photo */}
              <div className="lg:col-span-7">
                <div
                  onClick={() => setSelectedImage("/qatar-csr-award.jpg")}
                  className="group relative rounded-3xl overflow-hidden shadow-xl border border-gray-200/80 bg-[#001829] cursor-pointer"
                >
                  <div className="relative w-full aspect-[1024/403] overflow-hidden">
                    <Image
                      src="/qatar-csr-award.jpg"
                      alt="AWMPACK receiving Qatar CSR Award — CSR Initiative in the Environmental Sector"
                      fill
                      sizes="(max-width: 1024px) 100vw, 60vw"
                      className="object-contain group-hover:scale-[1.02] transition-transform duration-500"
                    />
                  </div>
                  <div className="p-4 sm:p-5 bg-gradient-to-r from-[#001829] to-[#002b49] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-t border-blue-900/60">
                    <div className="space-y-0.5">
                      <span className="inline-flex items-center space-x-1.5 text-[11px] font-bold uppercase tracking-wider text-emerald-400">
                        <Award className="w-3.5 h-3.5" />
                        <span>🇶🇦 Qatar CSR Award Recognition</span>
                      </span>
                      <p className="text-xs sm:text-sm font-bold text-white">
                        CSR Initiative in the Environmental Sector — Al Waad Manufacturing Packaging Company
                      </p>
                    </div>
                    <span className="text-[11px] font-semibold text-blue-200 bg-white/10 px-3 py-1 rounded-full whitespace-nowrap self-start sm:self-center">
                      Click to enlarge 🔍
                    </span>
                  </div>
                </div>
              </div>

              {/* Right — Content */}
              <div className="lg:col-span-5 space-y-5">
                <span className="text-xs font-bold uppercase tracking-wider text-[#0099e5]">
                  Qatar CSR Summit 2023 • Environmental Award
                </span>
                <h2 className="text-3xl sm:text-4xl font-black text-[#002b49] tracking-tight leading-tight">
                  Best CSR in Environmental Sector &amp; Giving Back to Qatar
                </h2>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                  At AWMPACK, our responsibility extends beyond manufacturing. Honored at the <strong>Qatar CSR Summit 2023</strong> for <strong>Best CSR in Environmental Sector</strong>, we partner with local environmental leaders to raise public awareness on recycling and contribute to Qatar National Vision 2030.
                </p>
                <ul className="space-y-3">
                  {[
                    "Winner: Best CSR in Environmental Sector — Qatar CSR Summit 2023",
                    "Partnership Declaration with Elite Paper Recycling for public environmental awareness",
                    "Supporting local Qatari workforce development & training",
                    "Zero-landfill wood recycling — Waste to Usable Product initiative",
                    "FSC® certified timber & ICV certified — maximizing In-Country Value for Qatar",
                  ].map((item, i) => (
                    <li key={i} className="flex items-start space-x-3 text-sm text-gray-700">
                      <span className="mt-0.5 w-5 h-5 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-2 flex flex-wrap gap-3">
                  <Link
                    href="/contact"
                    className="inline-block bg-[#0099e5] hover:bg-[#0077b6] text-white font-bold text-sm px-8 py-3 rounded-full shadow-md hover:shadow-lg transition-all"
                  >
                    Learn About Our Values
                  </Link>
                  <Link
                    href="/sustainability"
                    className="inline-flex items-center space-x-1.5 border border-emerald-600 text-emerald-700 hover:bg-emerald-50 font-bold text-sm px-6 py-3 rounded-full transition-all"
                  >
                    <Leaf className="w-4 h-4" />
                    <span>Waste to Usable Product</span>
                  </Link>
                </div>
              </div>
            </div>

            {/* Bottom Row: Official Award Trophy & Environmental Partnership Photo */}
            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Card 1: Qatar CSR Summit 2023 Trophy */}
              <div
                onClick={() => setSelectedImage("/qatar-csr-trophy-2023.jpg")}
                className="group rounded-3xl overflow-hidden shadow-lg border border-gray-200/80 bg-white cursor-pointer flex flex-col justify-between hover:border-[#0099e5]/60 hover:shadow-xl transition-all"
              >
                <div className="relative w-full h-[280px] sm:h-[320px] bg-[#f1f3f5] overflow-hidden">
                  <Image
                    src="/qatar-csr-trophy-2023.jpg"
                    alt="Qatar CSR Summit 2023 Trophy - Al Waad Packaging Manufacturing - Best CSR in Environmental Sector"
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-contain p-3 group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 bg-[#002b49]/90 text-white text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full backdrop-blur-sm">
                    Qatar CSR Summit 2023
                  </div>
                  <div className="absolute bottom-3 right-3 bg-[#002b49]/80 text-blue-100 text-[11px] font-semibold px-2.5 py-1 rounded-lg backdrop-blur-sm">
                    Click to enlarge 🔍
                  </div>
                </div>
                <div className="p-5 sm:p-6 bg-white border-t border-gray-100 space-y-1">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 block">
                    Official Award Trophy
                  </span>
                  <h3 className="text-lg font-black text-[#002b49] group-hover:text-[#0099e5] transition-colors">
                    Best CSR in Environmental Sector
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600">
                    Awarded to Al Waad Packaging Manufacturing at the Qatar CSR Summit 2023 for environmental leadership and circular wood waste management.
                  </p>
                </div>
              </div>

              {/* Card 2: Partnership Declaration Photo */}
              <div
                onClick={() => setSelectedImage("/qatar-csr-partnership.jpg")}
                className="group rounded-3xl overflow-hidden shadow-lg border border-gray-200/80 bg-white cursor-pointer flex flex-col justify-between hover:border-[#0099e5]/60 hover:shadow-xl transition-all"
              >
                <div className="relative w-full h-[280px] sm:h-[320px] bg-gray-100 overflow-hidden">
                  <Image
                    src="/qatar-csr-partnership.jpg"
                    alt="Signature of Partnership Declaration for Public Awareness on Environmental Recycling - AWMPC and Elite Paper Recycling"
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 bg-emerald-700/90 text-white text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full backdrop-blur-sm">
                    Strategic Environmental Partnership
                  </div>
                  <div className="absolute bottom-3 right-3 bg-[#002b49]/80 text-blue-100 text-[11px] font-semibold px-2.5 py-1 rounded-lg backdrop-blur-sm">
                    Click to enlarge 🔍
                  </div>
                </div>
                <div className="p-5 sm:p-6 bg-white border-t border-gray-100 space-y-1">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#0099e5] block">
                    AWMPC × Elite Paper Recycling
                  </span>
                  <h3 className="text-lg font-black text-[#002b49] group-hover:text-[#0099e5] transition-colors">
                    Public Awareness on Environmental Recycling
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600">
                    Official signature of partnership declaration promoting industrial recycling and environmental awareness across Qatar, including EPR&apos;s Eco-Dome sustainability initiative.
                  </p>
                  <div className="pt-2">
                    <a
                      href="https://www.qatar-tribune.com/article/169188/NATION/EPR-and-Al-Waad-to-promote-wood-paper-waste-recycling"
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center space-x-1.5 text-xs font-bold text-[#0099e5] hover:text-[#002b49] transition-colors"
                    >
                      <span>Read Full Coverage on Qatar Tribune</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Navigation Strip */}
            <div className="mt-14 p-6 sm:p-8 rounded-3xl bg-[#f8fafc] border border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="space-y-1 text-center sm:text-left">
                <h3 className="text-lg font-black text-[#002b49]">
                  Explore More About Al Waad Manufacturing Packaging Company
                </h3>
                <p className="text-xs sm:text-sm text-gray-600">
                  Learn about our Birkat Al-Awamer facility, leadership vision, and triple ISO certifications.
                </p>
              </div>
              <Link
                href="/about"
                className="inline-flex items-center space-x-2 px-6 py-3 rounded-full bg-[#002b49] hover:bg-[#0099e5] text-white text-xs sm:text-sm font-bold transition-all whitespace-nowrap"
              >
                <span>Back to About Us</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      {/* Image Modal Lightbox */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-in fade-in"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-4xl max-h-[90vh] w-full h-[80vh]">
            <Image
              src={selectedImage}
              alt="CSR Award & Partnership Preview"
              fill
              className="object-contain"
            />
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 bg-white/20 hover:bg-white/40 text-white px-4 py-2 rounded-full text-xs font-bold transition-all"
            >
              ✕ Close Preview
            </button>
          </div>
        </div>
      )}

      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
      <ContactModal
        isOpen={contactOpen}
        onClose={() => setContactOpen(false)}
        defaultTopic={contactTopic}
      />
    </div>
  );
}

