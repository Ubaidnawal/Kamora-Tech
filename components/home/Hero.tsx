"use client";

import { motion, useReducedMotion } from "framer-motion";
import { HeroSlider } from "@/components/home/HeroSlider";
import { ArrowLink } from "@/components/site/ArrowLink";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function Hero() {
  const reduceMotion = useReducedMotion();

  const enter = (delay: number) =>
    reduceMotion
      ? {}
      : {
          initial: { y: 16, opacity: 1 },
          animate: { y: 0, opacity: 1 },
          transition: { duration: 0.75, delay, ease: EASE },
        };

  return (
    <section
      className="hero-precision relative flex min-h-[64svh] flex-col overflow-hidden pb-2 sm:min-h-[68svh] lg:min-h-[72svh]"
      aria-labelledby="hero-heading"
    >
      <HeroSlider />

      <div className="site-container relative z-10 py-8 sm:py-10 lg:py-12">
        <div className="grid w-full items-center gap-12">
          <div className="relative max-w-[720px]">
            <motion.h1
              {...enter(0.08)}
              id="hero-heading"
              className="font-display text-[clamp(1.9rem,8.2vw,4.25rem)] font-light uppercase leading-[1.12] tracking-[-0.03em] text-[#0B0B0B]"
            >
              Digital solutions
              <br />
              <span className="text-[#0B0B0B]">built to move</span>
              <br />
              your business forward.
            </motion.h1>

            <motion.div {...enter(0.16)} className="mt-8 flex flex-wrap gap-2.5 sm:mt-10 sm:gap-3">
              <ArrowLink href="/#products" className="!rounded-sm !border-[#8B0D1A] !bg-[#8B0D1A] !text-[#FFFFFF] hover:!border-[#6A0914] hover:!bg-[#6A0914] hover:!text-[#FFFFFF]">Explore Products</ArrowLink>
              <ArrowLink href="/contact/" variant="outline" className="!rounded-sm !border-[#8B0D1A] !bg-[#8B0D1A] !text-[#FFFFFF] hover:!border-[#6A0914] hover:!bg-[#6A0914] hover:!text-[#FFFFFF]">Contact Us</ArrowLink>
            </motion.div>
          </div>
        </div>
      </div>

      <motion.div {...enter(0.32)} className="site-container relative mt-2 flex">
        <a
          href="#products"
          className="inline-flex min-h-10 items-center gap-2 font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-[#0B0B0B]/70 transition-colors hover:text-[#0B0B0B]"
        >
          <span className="text-[#0B0B0B]" aria-hidden="true">↓</span>
          Scroll to explore
        </a>
      </motion.div>
    </section>
  );
}
