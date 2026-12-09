import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionHeading from '../components/ui/SectionHeading';
import { LOCATIONS } from '../data/siteContent';

gsap.registerPlugin(ScrollTrigger);

const Locations = () => {
  const cardsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      cardsRef.current.forEach((card, i) => {
        if (card) {
          gsap.fromTo(
            card,
            { opacity: 0, y: 50 },
            {
              opacity: 1,
              y: 0,
              duration: 0.8,
              delay: i * 0.12,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 88%',
                toggleActions: 'play none none reverse',
              },
            }
          );
        }
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section className="section-padding section-spacing">
      <SectionHeading
        label="Where We Operate"
        title="Our Physical Hubs"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {LOCATIONS.map((loc, i) => (
          <div
            key={loc.name}
            ref={(el) => (cardsRef.current[i] = el)}
            className="group bg-asphalt border border-white/[0.06] p-8 md:p-10 relative overflow-hidden transition-all duration-500 hover:border-brand-light/30 opacity-0"
            data-cursor="VIEW SITE"
          >
            {/* Background number */}
            <span className="absolute -top-4 -right-2 font-display font-bold text-[120px] text-white/[0.02] leading-none select-none pointer-events-none">
              {String(i + 1).padStart(2, '0')}
            </span>

            {/* Subtitle badge */}
            <div className="inline-block px-3 py-1 border border-brand-light/30 mb-6">
              <span className="text-meta uppercase tracking-[0.15em] text-brand-light font-body text-[10px]">
                {loc.subtitle}
              </span>
            </div>

            {/* Name */}
            <h3 className="font-display font-semibold text-2xl md:text-3xl text-chalk mb-3 transition-colors duration-300 group-hover:text-brand-light">
              {loc.name}
            </h3>

            {/* Address */}
            <div className="space-y-1 mb-6">
              <p className="text-sm text-concrete font-body">{loc.address}</p>
              <p className="text-sm text-concrete/60 font-body">{loc.city}</p>
            </div>

            {/* Description */}
            <p className="text-sm text-concrete/80 leading-relaxed font-body">
              {loc.description}
            </p>

            {/* Bottom accent */}
            <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-brand-light transition-all duration-700 group-hover:w-full" />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Locations;
