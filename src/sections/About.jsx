import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionHeading from '../components/ui/SectionHeading';
import { SUSTAINABILITY } from '../data/siteContent';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const sectionRef = useRef(null);
  const contentRef = useRef(null);
  const imageRef = useRef(null);
  const videoRef = useRef(null);

  // Brand reel: only download once the panel is near the viewport, pause when off-screen,
  // and keep the still poster for visitors who prefer reduced motion.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!video.getAttribute('src')) video.src = '/videos/about-reel.mp4';
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { rootMargin: '200px 0px' }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        contentRef.current,
        { opacity: 0, x: -40 },
        {
          opacity: 1,
          x: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      gsap.fromTo(
        imageRef.current,
        { opacity: 0, x: 40, scale: 0.95 },
        {
          opacity: 1,
          x: 0,
          scale: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section-padding section-spacing">
      <SectionHeading label="Who We Are" title="About KandyBTL" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        {/* Text content */}
        <div ref={contentRef} className="opacity-0">
          <div className="space-y-6">
            <p className="text-lg text-chalk/90 leading-relaxed font-body">
              For over a decade, KandyBTL has been the undisputed leader in outdoor advertising
              across Sri Lanka's Central Province. What started as a small signage operation in
              Kandy has evolved into a full-spectrum below-the-line advertising powerhouse.
            </p>

            <p className="text-base text-concrete leading-relaxed font-body">
              Our network of 175+ premium advertising sites covers every major corridor, transit
              hub, and commercial zone in the Kandy District — achieving a remarkable 95% population
              reach. From towering roadside hoardings to smart bus shelters equipped with solar-powered
              LED systems, we engineer visibility at every scale.
            </p>

            <p className="text-base text-concrete leading-relaxed font-body">
              With 3,278+ completed BTL projects, our portfolio spans brand activations, guerrilla
              marketing campaigns, sports sponsorships, and urban signage systems — all delivered
              from our network of dedicated facilities: a production studio in Pallekele, an
              activation house in Aniwatthe, and our fabrication workshop in Nillambe.
            </p>
          </div>

          {/* Sustainability callout */}
          <div className="mt-10 p-8 bg-asphalt border border-white/[0.06] hover-brand">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-brand-light/10 flex items-center justify-center flex-shrink-0">
                <span className="text-brand-light text-xl">🌿</span>
              </div>
              <div>
                <h4 className="font-display font-semibold text-chalk text-lg mb-2">
                  {SUSTAINABILITY.projects}+ Sustainability Projects
                </h4>
                <p className="text-sm text-concrete leading-relaxed font-body">
                  {SUSTAINABILITY.description}
                </p>
                <div className="flex flex-wrap gap-3 mt-4">
                  {SUSTAINABILITY.initiatives.map((initiative) => (
                    <span
                      key={initiative}
                      className="text-xs px-3 py-1 border border-brand-light/20 text-brand-light/80 font-body"
                    >
                      {initiative}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Image / Visual */}
        <div ref={imageRef} className="opacity-0 relative">
          <div className="aspect-[4/5] bg-asphalt border border-white/[0.06] overflow-hidden relative">
            {/* Brand reel: Kandy BTL projects and services */}
            <video
              ref={videoRef}
              poster="/videos/about-reel-poster.webp"
              muted
              loop
              playsInline
              preload="none"
              aria-hidden="true"
              className="absolute inset-0 h-full w-full object-cover"
            />
            {/* Darken the footage so the wordmark stays readable */}
            <div className="absolute inset-0 bg-vanta/65" />
            <div className="absolute inset-0 bg-gradient-to-t from-vanta/90 via-vanta/20 to-vanta/60" />
            <div className="absolute inset-0 bg-gradient-to-br from-brand/20 via-transparent to-brand-light/10" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="w-24 h-24 border border-brand-light/30 mx-auto mb-6 flex items-center justify-center">
                  <div className="w-12 h-12 border border-brand-light/60 flex items-center justify-center">
                    <div className="w-4 h-4 bg-brand-light" />
                  </div>
                </div>
                <p className="text-meta uppercase tracking-[0.2em] text-chalk/70 font-body">
                  Est. 2014
                </p>
                <p className="font-display font-bold text-4xl text-chalk mt-2">
                  KANDY<span className="text-brand-light">BTL</span>
                </p>
                <p className="text-meta uppercase tracking-[0.15em] text-chalk/60 font-body mt-4">
                  Driving Brand Visibility
                </p>
              </div>
            </div>

            {/* Corner accents */}
            <div className="absolute top-0 left-0 w-8 h-[1px] bg-brand-light" />
            <div className="absolute top-0 left-0 w-[1px] h-8 bg-brand-light" />
            <div className="absolute bottom-0 right-0 w-8 h-[1px] bg-brand-light" />
            <div className="absolute bottom-0 right-0 w-[1px] h-8 bg-brand-light" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
