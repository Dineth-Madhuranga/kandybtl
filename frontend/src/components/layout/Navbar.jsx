import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import gsap from 'gsap';
import MagneticButton from '../ui/MagneticButton';
import { NAV_LINKS, BRAND } from '../../data/siteContent';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  // Animate navbar on mount
  useEffect(() => {
    gsap.fromTo(
      navRef.current,
      { y: -100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, delay: 0.5, ease: 'power3.out' }
    );
  }, []);

  return (
    <>
      <nav
        ref={navRef}
        className={`fixed top-0 left-0 w-full z-[1000] transition-all duration-500 border-b ${
          isScrolled
            ? 'glass-panel py-4 border-white/[0.06]'
            : 'bg-transparent py-6 border-transparent'
        }`}
      >
        <div className="section-padding flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="relative z-10" data-cursor="HOME">
            <img
              src="/images/logo.png"
              alt="KandyBTL - Outdoor Advertising Kandy"
              className="h-10 md:h-12 w-auto object-contain"
            />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-10">
            {NAV_LINKS.map((link) => (
              <MagneticButton
                key={link.path}
                as="div"
                strength={0.2}
                className="relative"
              >
                <Link
                  to={link.path}
                  className={`text-meta uppercase tracking-[0.15em] font-body transition-colors duration-300 ${
                    location.pathname === link.path
                      ? 'text-acid'
                      : 'text-concrete hover:text-chalk'
                  }`}
                  data-cursor="NAVIGATE"
                >
                  {link.label}
                  {location.pathname === link.path && (
                    <motion.div
                      layoutId="nav-indicator"
                      className="absolute -bottom-2 left-0 w-full h-[2px] bg-acid"
                      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    />
                  )}
                </Link>
              </MagneticButton>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:block">
            <MagneticButton strength={0.3}>
              <Link
                to="/contact"
                className="px-6 py-3 bg-acid text-vanta font-display font-semibold text-xs uppercase tracking-[0.15em] transition-all duration-300 hover:bg-chalk hover:text-vanta"
                data-cursor="CONTACT"
              >
                Work With Us
              </Link>
            </MagneticButton>
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden relative z-50 w-8 h-8 flex flex-col justify-center items-center gap-1.5"
            data-cursor="MENU"
            aria-label="Toggle navigation menu"
          >
            <motion.span
              animate={isMobileMenuOpen ? { rotate: 45, y: 5 } : { rotate: 0, y: 0 }}
              className="block w-6 h-[1.5px] bg-chalk origin-center"
              transition={{ duration: 0.3 }}
            />
            <motion.span
              animate={isMobileMenuOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
              className="block w-6 h-[1.5px] bg-chalk origin-center"
              transition={{ duration: 0.2 }}
            />
            <motion.span
              animate={isMobileMenuOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
              className="block w-6 h-[1.5px] bg-chalk origin-center"
              transition={{ duration: 0.3 }}
            />
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[999] bg-vanta flex flex-col justify-center items-center"
          >
            <div className="flex flex-col items-center gap-8">
              {NAV_LINKS.map((link, i) => (
                <motion.div
                  key={link.path}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 30 }}
                  transition={{ delay: 0.1 + i * 0.08, duration: 0.5 }}
                >
                  <Link
                    to={link.path}
                    className={`font-display font-semibold text-4xl md:text-5xl transition-colors duration-300 ${
                      location.pathname === link.path ? 'text-acid' : 'text-chalk hover:text-acid'
                    }`}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.5 }}
                className="mt-8"
              >
                <Link
                  to="/contact"
                  className="px-8 py-4 bg-acid text-vanta font-display font-semibold text-sm uppercase tracking-[0.15em]"
                >
                  Work With Us
                </Link>
              </motion.div>
            </div>

            {/* Mobile menu footer info */}
            <div className="absolute bottom-12 left-0 w-full section-padding">
              <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-meta text-concrete">
                <span>{BRAND.phone}</span>
                <span>{BRAND.email.marketing}</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
