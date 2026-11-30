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
    <div
      className="relative mx-auto aspect-[1/1.08] w-full max-w-[540px] overflow-hidden rounded-lg border border-white/10 bg-black shadow-[0_30px_90px_-45px_rgba(176,0,32,0.75)] sm:aspect-[1/1] lg:aspect-[1.05/1] lg:max-w-[640px]"
      aria-label="Kamora Tech project highlights"
      role="img"
    >
      {slides.map((slide, index) => (
        <Image
          key={slide.src}
          src={slide.src}
          alt={index === 0 ? slide.alt : ""}
          fill
          priority={index === 0}
          loading={index === 0 ? "eager" : "lazy"}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 70vw, 640px"
          className="hero-slide object-cover object-center"
          style={{ animationDelay: `${index * 2}s` }}
        />
      ))}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-black/25" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1 bg-white/10" aria-hidden="true">
        <div className="hero-progress-fill h-full bg-brass" />
      </div>
    </div>
  );
}
