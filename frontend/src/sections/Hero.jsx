import { Link } from 'react-router-dom';
import ScrollMorphHero from '../components/ui/ScrollMorphHero';
import MagneticButton from '../components/ui/MagneticButton';

const Hero = () => {
  return (
    <ScrollMorphHero>
      {/* This content fades in when the card arc forms */}
      <span className="text-meta uppercase tracking-[0.25em] text-brand-light font-body mb-4 block">
        Kandy's Premier Outdoor Agency
      </span>
      <h2 className="text-3xl md:text-5xl font-display font-bold text-chalk tracking-tight mb-4">
        DRIVING BRAND<br />VISIBILITY
      </h2>
      <p className="text-sm md:text-base text-concrete max-w-lg leading-relaxed font-body mb-8">
        Premier outdoor advertising across Kandy, Sri Lanka.
        Over 3,278+ BTL projects delivered with 95% population reach.
      </p>

      {/* CTA Buttons — pointer-events-auto since parent is pointer-events-none */}
      <div className="flex flex-wrap justify-center gap-4 pointer-events-auto">
        <MagneticButton strength={0.3}>
          <Link
            to="/services"
            className="inline-flex items-center gap-3 px-8 py-4 bg-brand text-chalk font-display font-semibold text-sm uppercase tracking-[0.1em] transition-all duration-300 hover:bg-chalk hover:text-vanta"
          >
            Explore Our Work
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </MagneticButton>

        <MagneticButton strength={0.3}>
          <Link
            to="/contact"
            className="inline-flex items-center gap-3 px-8 py-4 border border-chalk/20 text-chalk font-display font-medium text-sm uppercase tracking-[0.1em] transition-all duration-300 hover:border-brand-light hover:text-brand-light"
          >
            Get In Touch
          </Link>
        </MagneticButton>
      </div>
    </ScrollMorphHero>
  );
};

export default Hero;
