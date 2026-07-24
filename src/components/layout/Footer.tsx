import Link from "next/link";
import { SITE_CONFIG, NAV_LINKS } from "@/lib/constants";
import { Logo } from "@/components/layout/Logo";

export function Footer() {
  const menuLinks = NAV_LINKS.filter((l) => l.label !== "Log In");

  return (
    <footer className="bg-[#111111] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          {/* Left — Company info */}
          <div>
            <Logo href="/" size="sm" className="mb-6" />
            <address className="text-gray-400 text-sm leading-relaxed not-italic mb-4">
              {SITE_CONFIG.address.line1},<br />
              {SITE_CONFIG.address.line2},<br />
              {SITE_CONFIG.address.city},<br />
              {SITE_CONFIG.address.country}
            </address>
            <p className="text-gray-400 text-sm mb-1">
              Mail{" "}
              <a href={`mailto:${SITE_CONFIG.email}`} className="text-white hover:text-gold transition-colors">
                {SITE_CONFIG.email}
              </a>
            </p>
            <p className="text-gray-400 text-sm mb-1">Reg No {SITE_CONFIG.registrationNo}</p>
            <p className="text-gray-400 text-sm">CIN {SITE_CONFIG.cin}</p>
          </div>

          {/* Middle — Menu */}
          <div>
            <h3 className="font-heading text-sm uppercase tracking-widest text-white mb-6">Menu</h3>
            <ul className="space-y-3">
              {menuLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-400 text-sm hover:text-gold transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Right — Socials */}
          <div>
            <h3 className="font-heading text-sm uppercase tracking-widest text-white mb-6">Socials</h3>
            <ul className="space-y-3">
              <li>
                <a href={SITE_CONFIG.social.facebook} target="_blank" rel="noopener noreferrer" className="text-gray-400 text-sm hover:text-gold transition-colors">
                  Facebook
                </a>
              </li>
              <li>
                <a href={SITE_CONFIG.social.twitter} target="_blank" rel="noopener noreferrer" className="text-gray-400 text-sm hover:text-gold transition-colors">
                  Twitter
                </a>
              </li>
              <li>
                <a href={SITE_CONFIG.social.linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-400 text-sm hover:text-gold transition-colors">
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 text-center">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} {SITE_CONFIG.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
