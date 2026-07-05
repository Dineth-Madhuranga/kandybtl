import { Link } from 'react-router-dom';
import MagneticButton from '../ui/MagneticButton';
import { BRAND, SERVICES, LOCATIONS, NAV_LINKS } from '../../data/siteContent';

const Footer = () => {
  return (
    <footer className="bg-asphalt border-t border-white/[0.06]">
      {/* Main footer content */}
      <div className="section-padding py-20 md:py-28">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Column 1: Brand */}
          <div className="lg:col-span-1">
            <Link to="/" data-cursor="HOME" className="inline-block mb-6">
              <img
                src="/images/logo.png"
                alt="KandyBTL - Outdoor Advertising Kandy"
                className="h-10 w-auto object-contain"
              />
            </Link>
            <p className="text-sm text-concrete leading-relaxed font-body mb-6 max-w-xs">
              {BRAND.description}
            </p>
            <div className="flex gap-4">
              {Object.entries(BRAND.social).map(([platform, url]) => (
                <a
                  key={platform}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 border border-white/[0.08] flex items-center justify-center text-concrete hover:text-acid hover:border-acid/40 transition-all duration-300"
                  data-cursor={platform.toUpperCase()}
                >
                  <span className="text-xs font-display font-medium uppercase">
                    {platform.slice(0, 2)}
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Services */}
          <div>
            <h4 className="text-meta uppercase tracking-[0.15em] text-acid font-display font-medium mb-6">
              Our Services
            </h4>
            <ul className="space-y-3">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    to="/services"
                    className="text-sm text-concrete hover:text-chalk transition-colors duration-300 font-body"
                  >
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Locations */}
          <div>
            <h4 className="text-meta uppercase tracking-[0.15em] text-acid font-display font-medium mb-6">
              Our Locations
            </h4>
            <ul className="space-y-4">
              {LOCATIONS.map((loc) => (
                <li key={loc.name}>
                  <p className="text-sm text-chalk font-body font-medium">{loc.name}</p>
                  <p className="text-xs text-concrete font-body">{loc.address}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h4 className="text-meta uppercase tracking-[0.15em] text-acid font-display font-medium mb-6">
              Get In Touch
            </h4>
            <div className="space-y-4">
              <div>
                <p className="text-xs text-concrete font-body mb-1">Phone</p>
                <a
                  href={`tel:${BRAND.phone.replace(/\s/g, '')}`}
                  className="text-sm text-chalk font-body hover:text-acid transition-colors duration-300"
                >
                  {BRAND.phone}
                </a>
              </div>
              <div>
                <p className="text-xs text-concrete font-body mb-1">Email</p>
                <a
                  href={`mailto:${BRAND.email.marketing}`}
                  className="text-sm text-chalk font-body hover:text-acid transition-colors duration-300"
                >
                  {BRAND.email.marketing}
                </a>
              </div>
              <div>
                <p className="text-xs text-concrete font-body mb-1">Hours</p>
                <p className="text-sm text-concrete font-body">{BRAND.hours.weekday}</p>
                <p className="text-sm text-concrete font-body">{BRAND.hours.weekend}</p>
              </div>
            </div>

            <div className="mt-8">
              <MagneticButton strength={0.3}>
                <Link
                  to="/contact"
                  className="inline-block px-6 py-3 bg-acid text-vanta font-display font-semibold text-xs uppercase tracking-[0.15em] transition-all duration-300 hover:bg-chalk"
                  data-cursor="CONTACT"
                >
                  Work With Us
                </Link>
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/[0.06]">
        <div className="section-padding py-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-concrete/60 font-body">
            © {new Date().getFullYear()} KandyBTL (Pvt) Ltd. All rights reserved.
          </p>
          <div className="flex gap-6">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="text-xs text-concrete/60 hover:text-acid transition-colors duration-300 font-body"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
