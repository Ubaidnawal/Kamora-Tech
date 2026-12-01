import Image from "next/image";
import { Fragment } from "react";

const slides = [
  { src: "/products/business-website.png", alt: "Kamora Tech business website design" },
  { src: "/products/e-commerce-website.png", alt: "Kamora Tech e-commerce website design" },
  { src: "/products/hospital-management-system.png", alt: "Kamora Tech hospital website design" },
  { src: "/products/school-management-system.png", alt: "Kamora Tech school website design" },
  { src: "/products/restaurant-website.png", alt: "Kamora Tech restaurant website design" },
  { src: "/products/portfolio-website.png", alt: "Kamora Tech portfolio website design" },
  { src: "/products/custom-software-development.png", alt: "Kamora Tech custom software design" },
  { src: "/products/ice-cream-website.png", alt: "Kamora Tech ice cream website design" },
];

export function HeroSlider() {
  return (
    <div className="absolute inset-0 -z-20 overflow-hidden bg-[#F5F2ED]" aria-label="Kamora Tech project highlights" role="img">
      {slides.map((slide, index) => (
        <Fragment key={slide.src}>
          <Image
            src={slide.src}
            alt=""
            aria-hidden="true"
            fill
            loading={index === 0 ? "eager" : "lazy"}
            sizes="100vw"
            className="hero-slide hero-bg-backdrop"
            style={{ animationDelay: `${index * 2}s` }}
            data-first={index === 0 ? "true" : undefined}
          />
          <Image
            src={slide.src}
            alt={index === 0 ? slide.alt : ""}
            fill
            priority={index === 0}
            loading={index === 0 ? "eager" : "lazy"}
            sizes="100vw"
            className="hero-slide hero-bg-image"
            style={{ animationDelay: `${index * 2}s` }}
            data-first={index === 0 ? "true" : undefined}
          />
        </Fragment>
      ))}
      <div className="pointer-events-none absolute inset-0" style={{ backgroundColor: "rgba(245, 242, 237, 0.16)" }} aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: "linear-gradient(90deg, rgba(245,242,237,0.9) 0%, rgba(245,242,237,0.64) 46%, rgba(245,242,237,0.12) 100%)" }}
        aria-hidden="true"
      />
    </div>
  );
}
