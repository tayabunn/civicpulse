'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Sparkles } from 'lucide-react';
import { Button } from '../ui/button';
import { FAQSection } from './faq-section';

export function FaqsPageContent() {
  return (
    <div className="font-sans">
      {/* 1. FULL-BLEED FAQ HERO (Matching /about, /services, /features & /portals) */}
      <section className="relative overflow-hidden pt-32 pb-16 sm:pt-36 sm:pb-24 min-h-[640px] flex items-center">
        <div className="absolute inset-0 z-0 overflow-hidden">
          <Image
            src="/about-gis-dispatch.jpg"
            alt="City map and service coverage planning for civic questions"
            fill
            priority
            sizes="100vw"
            quality={80}
            className="object-cover scale-105"
          />
          <div className="absolute inset-0 bg-[#F7F5EF]/60 dark:bg-[#0B0F17]/70 backdrop-blur-[1px] transition-colors duration-300" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-[#e2fa6b]/90 dark:from-[#0B0F17]/95 via-[#e2fa6b]/55 dark:via-[#0B0F17]/60 via-35% to-transparent to-70% transition-colors duration-300" />
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#e2fa6b] dark:from-[#0B0F17] to-transparent transition-colors duration-300" />
        </div>

        <div className="relative z-10 w-[80%] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-bold uppercase tracking-wider bg-[#e2fa6b] text-[#202B45]">
             CivicPulse Help Center • Answers &amp; Guides
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-display text-[#202B45] dark:text-white tracking-tight leading-[1.08]">
              Every Question. <br />
              Verified{' '}
              <span className="font-serif italic font-normal text-[#315CFF] dark:text-[#6280FF]">
                Answers.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-[#202B45]/90 dark:text-slate-200 max-w-xl leading-relaxed font-medium">
              Find clear answers on reporting civic issues, tracking live repair progress, department SLAs, and securing role-based portal access — all in one help center.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a href="#faqs">
                <Button className="rounded-full bg-[#315CFF] hover:bg-[#244BE0] text-white px-7 h-11 text-sm font-semibold shadow-lg">
                  Browse FAQs
                </Button>
              </a>
              <Link href="/contact">
                <Button
                  variant="outline"
                  className="rounded-full bg-white/90 dark:bg-[#141B29]/90 border-[#D5DAE3] dark:border-[#232F46] text-[#202B45] dark:text-white px-6 h-11 text-sm font-semibold"
                >
                  Ask the Team
                </Button>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#141B29] space-y-5">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="font-bold text-[#315CFF] dark:text-[#6280FF] uppercase tracking-wider">
                  Help Center
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#e2fa6b] text-[#202B45] font-bold">
                  LIVE SUPPORT
                </span>
              </div>

              <div className="relative grid grid-cols-2 pt-1">
                <span
                  aria-hidden="true"
                  className="absolute left-1/2 top-1 -bottom-5 border-l border-dashed border-[#D5DAE3] dark:border-[#232F46]"
                />
                <div className="p-4">
                  <p className="text-3xl font-bold font-display text-[#202B45] dark:text-white">
                    6
                  </p>
                  <p className="text-xs text-[#606B7D] dark:text-slate-400 mt-0.5">
                    Answers Published
                  </p>
                </div>
                <div className="p-4">
                  <p className="text-3xl font-bold font-display text-[#315CFF] dark:text-[#6280FF]">
                    4
                  </p>
                  <p className="text-xs text-[#606B7D] dark:text-slate-400 mt-0.5">
                    Topic Areas
                  </p>
                </div>
                <div className="p-4 border-t border-dashed border-[#D5DAE3] dark:border-[#232F46]">
                  <p className="text-3xl font-bold font-display text-[#202B45] dark:text-white">
                    24/7
                  </p>
                  <p className="text-xs text-[#606B7D] dark:text-slate-400 mt-0.5">
                    Self-Service Access
                  </p>
                </div>
                <div className="p-4 border-t border-dashed border-[#D5DAE3] dark:border-[#232F46]">
                  <p className="text-3xl font-bold font-display text-[#315CFF] dark:text-[#6280FF]">
                    4 min
                  </p>
                  <p className="text-xs text-[#606B7D] dark:text-slate-400 mt-0.5">
                    Avg. First Response
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-dashed border-[#D5DAE3] dark:border-[#232F46] flex items-center justify-between text-xs text-[#606B7D] dark:text-slate-400">
                <span>Can&apos;t find your answer?</span>
                <Link href="/contact" className="font-semibold text-[#315CFF] dark:text-[#6280FF] hover:underline">
                  Ask the Team →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. INTERACTIVE FAQ LIST WITH TOP CURVY SHAPE (Matching Home Features Section) */}
      <div className="relative">
        <div className="absolute top-0 inset-x-0 w-full pointer-events-none overflow-hidden leading-none z-10 flex justify-center">
          <svg
            viewBox="0 0 992 52"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-[94%] sm:w-[88%] lg:w-[78%] sm:max-w-2xl lg:max-w-4xl h-8 sm:h-10 lg:h-12 drop-shadow-[0_4px_16px_rgba(0,0,0,0.08)]"
            preserveAspectRatio="none"
          >
            <path
              d="M0 0H992H937.518C910.429 0 884.499 10.9901 865.66 30.456L859.547 36.772C850.128 46.5049 837.163 52 823.618 52H164.801C150.309 52 136.541 45.6684 127.108 34.6667C108.244 12.6631 80.7071 0 51.7238 0H0Z"
              className="fill-[#e2fa6b] dark:fill-[#0B0F17] transition-colors duration-300"
            />
          </svg>
        </div>
        <FAQSection />
      </div>
    </div>
  );
}
