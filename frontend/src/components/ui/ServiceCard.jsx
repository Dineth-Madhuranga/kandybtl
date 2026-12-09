import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Background videos only load and play on hover, and never on touch devices.
const canHover = () =>
  typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

const ServiceCard = ({ service, index }) => {
  const cardRef = useRef(null);
  const videoRef = useRef(null);

  const playVideo = () => {
    const video = videoRef.current;
    if (!video || !canHover()) return;
    if (!video.src) video.src = service.video;
    video.play().catch(() => {});
  };

  const pauseVideo = () => {
    videoRef.current?.pause();
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        cardRef.current,
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay: index * 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: cardRef.current,
            start: 'top 88%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, cardRef);

    return () => ctx.revert();
  }, [index]);

  return (
    <div
      ref={cardRef}
      data-cursor="VIEW"
      onMouseEnter={playVideo}
      onMouseLeave={pauseVideo}
      className="group relative bg-asphalt border border-white/[0.06] p-8 md:p-10 transition-all duration-500 hover:border-brand-light/40 hover:shadow-[0_0_40px_rgba(157,188,214,0.08)] overflow-hidden"
    >
      {/* Video Background */}
      {service.video && (
        <div className="absolute inset-0 z-0 opacity-0 group-hover:opacity-30 transition-opacity duration-700 ease-out">
          <video
            ref={videoRef}
            preload="none"
            loop
            muted
            playsInline
            aria-hidden="true"
            className="w-full h-full object-cover scale-105 group-hover:scale-100 transition-transform duration-1000 ease-out"
          />
          {/* Dark overlay to ensure text readability */}
          <div className="absolute inset-0 bg-vanta/60" />
        </div>
      )}

      {/* Content */}
      <div className="relative z-10">
        {/* Index number */}
        <span className="absolute top-0 right-0 text-meta text-concrete/30 font-display font-medium">
          {String(index + 1).padStart(2, '0')}
        </span>



        {/* Title */}
        <h3 className="font-display font-semibold text-xl md:text-2xl text-chalk mb-4 transition-colors duration-300 group-hover:text-brand-light">
          {service.title}
        </h3>

        {/* Description */}
        <p className="text-sm leading-relaxed text-concrete font-body mb-6">
          {service.description}
        </p>

        {/* Features */}
        <ul className="space-y-2 mb-8">
          {service.features.map((feature, i) => (
            <li
              key={i}
              className="flex items-center gap-3 text-xs text-concrete/80 font-body"
            >
              <span className="w-1 h-1 bg-brand-light/60 rounded-full flex-shrink-0 group-hover:bg-brand-light transition-colors duration-300" />
              <span className="group-hover:text-chalk transition-colors duration-300">{feature}</span>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div className="flex items-center gap-2 text-meta uppercase tracking-[0.15em] text-concrete group-hover:text-brand-light transition-colors duration-300 mt-auto">
          <span>Learn More</span>
          <svg
            className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-2"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </div>
      </div>

      {/* Bottom accent line */}
      <div className="absolute bottom-0 left-0 z-20 w-0 h-[2px] bg-brand-light transition-all duration-500 group-hover:w-full" />
    </div>
  );
};

export default ServiceCard;
