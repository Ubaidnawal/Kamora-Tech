"use client";

import { motion, useReducedMotion } from "framer-motion";
import { HeroSlider } from "@/components/home/HeroSlider";
import { ArrowLink } from "@/components/site/ArrowLink";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const capabilities = ["Business websites", "Custom software", "Automation"];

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
      className="hero-precision relative flex min-h-[86svh] flex-col overflow-hidden pb-2 sm:min-h-[80svh] lg:min-h-[76svh]"
      aria-labelledby="hero-heading"
    >
      <HeroSlider />

      <div className="site-container relative z-10 flex flex-1 items-start py-6 sm:py-8 lg:py-10">
        <div className="grid w-full items-center gap-12">
          <div className="relative max-w-[720px]">
            <motion.div {...enter(0)} className="mb-6 flex items-center gap-3 sm:mb-8">
              <span className="h-px w-9 bg-brass" aria-hidden="true" />
              <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-[#0B0B0B]/70 sm:text-[11px]">
                Kamora Tech <span className="mx-1.5 text-[#0B0B0B]">/</span> Business Growth Studio
              </p>
            </motion.div>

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

            <motion.p
              {...enter(0.16)}
              className="mt-5 max-w-[52ch] font-sans text-[13px] leading-[1.7] text-[#0B0B0B]/80 sm:mt-6 sm:text-[14px] lg:text-[15px]"
            >
              Business websites, management systems and custom software designed, built and maintained as one connected product.
            </motion.p>

            <motion.div {...enter(0.24)} className="mt-6 flex flex-wrap gap-2.5 sm:mt-8 sm:gap-3">
              <ArrowLink href="/#products" className="!rounded-sm !border-[#8B0D1A] !bg-[#8B0D1A] !text-[#FFFFFF] hover:!border-[#6A0914] hover:!bg-[#6A0914] hover:!text-[#FFFFFF]">Explore Products</ArrowLink>
              <ArrowLink href="/contact/" variant="outline" className="!rounded-sm !border-[#8B0D1A] !bg-[#8B0D1A] !text-[#FFFFFF] hover:!border-[#6A0914] hover:!bg-[#6A0914] hover:!text-[#FFFFFF]">Contact Us</ArrowLink>
            </motion.div>

            <motion.ul
              {...enter(0.32)}
              className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[#0B0B0B]/20 pt-4 font-sans text-[9px] font-medium uppercase tracking-[0.14em] text-[#0B0B0B]/75 sm:mt-9 sm:gap-x-5 sm:text-[10px]"
              aria-label="Capabilities"
            >
              {capabilities.map((capability) => (
                <li key={capability} className="flex items-center gap-2">
                  <span className="h-1 w-1 bg-[#0B0B0B]" aria-hidden="true" />
                  {capability}
                </li>
              ))}
            </motion.ul>
          </div>
        </div>
      </div>

      <motion.div {...enter(0.4)} className="site-container relative flex items-end">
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
