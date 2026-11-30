import Image from "next/image";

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
        <Image
          key={slide.src}
          src={slide.src}
          alt={index === 0 ? slide.alt : ""}
          fill
          priority={index === 0}
          loading={index === 0 ? "eager" : "lazy"}
          sizes="100vw"
          className="hero-slide hero-bg-image"
          style={{ animationDelay: `${index * 2}s` }}
        />
      ))}
      <div className="pointer-events-none absolute inset-0" style={{ backgroundColor: "rgba(255, 255, 255, 0.24)" }} aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: "linear-gradient(90deg, rgba(255,255,255,0.82) 0%, rgba(255,255,255,0.52) 48%, rgba(255,255,255,0.16) 100%)" }}
        aria-hidden="true"
      />
    </div>
  );
}
