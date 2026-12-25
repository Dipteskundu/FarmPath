"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Icon, type IconName } from "@/components/icons";
import { IoPlay } from "react-icons/io5";
import { useLanguage } from "@/contexts/LanguageContext";
import { CountUp, Reveal } from "@/components/motion";
import { HERO_STATS } from "./landingData";

export function HeroSection() {
  const { language } = useLanguage();
  const t = (bn: string, en: string) => (language === "bn" ? bn : en);

  return (
    <section id="home" className="relative overflow-hidden bg-[#f4faf5] dark:bg-[#07140d]">
      <div className="absolute inset-0">
        <Image
          src="/farmer-hero-exact.jpg"
          alt={t("সবুজ ক্ষেতে স্মার্টফোন ব্যবহার করা কৃষক", "Farmer in a lush green crop field")}
          fill
          priority
          sizes="100vw"
          className="object-cover object-[68%_center] sm:object-center"
        />
      </div>

      {/* Light editorial scrim: soft veil + bottom-up fade on mobile, left fade on
          desktop so the photo stays bright and airy behind the content. */}
      <div className="absolute inset-0 bg-[#f4faf5]/45 sm:bg-transparent dark:bg-[#07140d]/45 sm:dark:bg-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#f4faf5] via-[#f4faf5]/80 to-transparent sm:bg-gradient-to-r sm:via-[#f4faf5]/60 dark:from-[#07140d] dark:via-[#07140d]/80 sm:dark:via-[#07140d]/60" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-20 pb-[calc(4rem+env(safe-area-inset-bottom))] sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-28">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="space-y-6 text-center sm:text-left lg:col-span-6">


            <Reveal delay={0.08} y={18}>
              <h1 className="text-[2.1rem] font-extrabold leading-[1.08] tracking-tight text-slate-900 dark:text-[#f0f0f0] sm:text-4xl lg:text-[3.4rem]">
                {t("স্মার্টভাবে চাষ করুন,", "Grow Smarter,")}
                <br />
                <span className="hero-shine bg-gradient-to-r from-emerald-700 via-emerald-500 to-emerald-700 bg-clip-text text-transparent dark:from-emerald-400 dark:via-teal-400 dark:to-emerald-400">
                  {t("ভালো ফলন পান,", "Farm Better,")}
                </span>
                <br />
                <span className="whitespace-nowrap">{t("সুন্দর ভবিষ্যৎ গড়ুন", "Build a Greener Future")}</span>
              </h1>
            </Reveal>

            <Reveal delay={0.13} y={18}>
              <p className="mx-auto max-w-xl text-[15px] leading-relaxed text-slate-600 sm:mx-0 sm:text-base dark:text-[#a0a0a0]">
                {t(
                  "FarmPath কৃষকদের আধুনিক সরঞ্জাম, বিশেষজ্ঞ পরামর্শ ও বিশ্বস্ত বাজারের সুযোগ এক জায়গায় এনে দেয়।",
                  "FarmPath connects farmers with modern tools, expert advice and trusted market opportunities — all in one powerful platform."
                )}
              </p>
            </Reveal>

            <Reveal delay={0.18} y={16}>
              <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap sm:items-center">
                <Link
                  href="/register"
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-emerald-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald-600/25 ring-1 ring-emerald-700/10 transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-700 hover:shadow-xl hover:shadow-emerald-600/30 active:scale-[0.98] dark:bg-emerald-500 dark:text-emerald-950 dark:shadow-emerald-500/20 dark:ring-emerald-400/20 dark:hover:bg-emerald-400"
                >
                  {t("প্ল্যাটফর্ম দেখুন", "Explore Platform")}
                  <span className="transition-transform duration-200 group-hover:translate-x-0.5">
                    <Icon name={"ArrowRight" as IconName} size={16} />
                  </span>
                </Link>
                <Link
                  href="#community"
                  className="inline-flex items-center justify-center gap-2.5 rounded-full border border-white/70 bg-white/70 px-6 py-3.5 text-sm font-semibold text-slate-800 shadow-sm backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:shadow-md active:scale-[0.98] dark:border-white/10 dark:bg-white/[0.08] dark:text-[#f0f0f0] dark:hover:bg-white/[0.12]"
                >
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white shadow-sm ring-1 ring-slate-900/5 dark:bg-white/10 dark:ring-white/10">
                    <IoPlay
                      size={12}
                      className="translate-x-px text-emerald-600 dark:text-emerald-400"
                    />
                  </span>
                  {t("ভিডিও দেখুন", "Watch Stories")}
                </Link>
              </div>
            </Reveal>

            {/* Frosted glass stats bar with count-up numbers */}
            <Reveal delay={0.24} y={14}>
              <div className="mx-auto grid w-full max-w-md grid-cols-3 divide-x divide-slate-900/10 rounded-2xl border border-white/60 bg-white/65 shadow-lg shadow-emerald-900/5 backdrop-blur-md sm:mx-0 dark:divide-white/10 dark:border-white/10 dark:bg-white/[0.06] dark:shadow-black/20">
                {HERO_STATS.map((stat) => (
                  <div key={stat.labelEn} className="flex flex-col items-center gap-1.5 px-2 py-3.5 text-center">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100/90 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400">
                      <Icon name={stat.icon as IconName} size={14} />
                    </span>
                    <CountUp
                      value={stat.value}
                      className="text-base font-extrabold leading-none text-slate-900 dark:text-[#f0f0f0]"
                    />
                    <p className="text-[11px] leading-tight text-slate-500 dark:text-[#a0a0a0]">
                      {t(stat.labelBn, stat.labelEn)}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
