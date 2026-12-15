import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionHeading from '../components/ui/SectionHeading';
import { NEWS } from '../data/siteContent';

gsap.registerPlugin(ScrollTrigger);

const News = () => {
  const cardsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      cardsRef.current.forEach((card, i) => {
        if (card) {
          gsap.fromTo(card,
            { opacity: 0, y: 40 },
            { opacity: 1, y: 0, duration: 0.8, delay: i * 0.1, ease: 'power3.out',
              scrollTrigger: { trigger: card, start: 'top 88%', toggleActions: 'play none none reverse' } }
          );
        }
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <section className="section-padding section-spacing relative">
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-brand-light/20 to-transparent" />
      <SectionHeading label="Latest Updates" title="What's New" />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {NEWS.map((item, i) => (
          <article key={item.id} ref={(el) => (cardsRef.current[i] = el)}
            className="group bg-asphalt border border-white/[0.06] overflow-hidden transition-all duration-500 hover:border-brand-light/30 opacity-0"
            data-cursor="READ">
            <div className="h-48 relative overflow-hidden bg-asphalt">
              {item.image ? (
                <>
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    width="500"
                    height="250"
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-asphalt/40 via-transparent to-vanta/20" />
                </>
              ) : (
                <>
                  <div className="absolute inset-0 bg-gradient-to-br from-brand-light/10 via-asphalt to-vanta" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="font-display font-bold text-6xl text-white/[0.04]">{String(item.id).padStart(2, '0')}</span>
                  </div>
                </>
              )}
              <div className="absolute top-4 left-4">
                <span className="px-3 py-1 bg-brand text-chalk font-display font-semibold text-[10px] uppercase tracking-[0.15em]">{item.tag}</span>
              </div>
            </div>
            <div className="p-6 md:p-8">
              <p className="text-meta text-concrete/50 font-body mb-3">{item.date}</p>
              <h3 className="font-display font-semibold text-lg text-chalk mb-4 transition-colors duration-300 group-hover:text-brand-light leading-tight">{item.title}</h3>
              <p className="text-sm text-concrete leading-relaxed font-body">{item.excerpt}</p>
              <div className="mt-6 flex items-center gap-2 text-meta uppercase tracking-[0.15em] text-concrete group-hover:text-brand-light transition-colors duration-300">
                <span>Read More</span>
                <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default News;
