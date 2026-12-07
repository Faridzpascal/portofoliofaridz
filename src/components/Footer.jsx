import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, MapPin, Phone } from 'lucide-react';
import { FOOTER_DATA, NAV_ITEMS } from '../data/portfolioData';
import { scrollToSection } from '../utils/scrollToSection';
import './Footer.css';

function LinkedinIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function TikTokIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
    </svg>
  );
}

const SOCIAL_ICONS = {
  Mail: () => <Mail size={16} />,
  Phone: () => <Phone size={16} />,
  Linkedin: LinkedinIcon,
  Instagram: InstagramIcon,
  TikTok: TikTokIcon,
};

export default function Footer() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(FOOTER_DATA.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${FOOTER_DATA.email}`;
    }
  };

  return (
    <footer id="contact" className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <a
              href="#home"
              className="footer__logo"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('home');
              }}
            >
              <span className="footer__monogram" aria-hidden="true">
                F
              </span>
              <span>{FOOTER_DATA.name}</span>
            </a>

            <p className="footer__desc">{FOOTER_DATA.description}</p>

            <p className="footer__location">
              <MapPin size={15} />
              <span>{FOOTER_DATA.location}</span>
            </p>

            <div className="footer__email-box">
              <a href={`mailto:${FOOTER_DATA.email}`} className="footer__email-link">
                <Mail size={16} />
                <span>{FOOTER_DATA.email}</span>
              </a>
              <button
                type="button"
                className="footer__copy-btn"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
              >
                {copied ? <Check size={15} /> : <Copy size={15} />}
                <span>{copied ? 'Tersalin' : 'Salin'}</span>
              </button>
            </div>
          </div>

          <div className="footer__columns">
            <div className="footer__col">
              <h3 className="footer__col-title">Navigasi</h3>
              <ul className="footer__nav-list">
                {NAV_ITEMS.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="footer__link"
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection(item.id);
                      }}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer__col">
              <h3 className="footer__col-title">Kontak & Sosial</h3>
              <ul className="footer__social-list">
                {FOOTER_DATA.socials.map((social) => {
                  const Icon = SOCIAL_ICONS[social.icon] || SOCIAL_ICONS.Mail;
                  const isExternal = social.href.startsWith('http');
                  return (
                    <li key={social.id}>
                      <a
                        href={social.href}
                        className="footer__social-link"
                        target={isExternal ? '_blank' : undefined}
                        rel={isExternal ? 'noopener noreferrer' : undefined}
                      >
                        <span className="footer__social-icon" aria-hidden="true">
                          <Icon />
                        </span>
                        <span className="footer__social-label">{social.label}</span>
                        <ArrowUpRight size={14} className="footer__social-arrow" />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <p className="footer__copyright">{FOOTER_DATA.copyright}</p>
          <p className="footer__note">Dibangun dengan desain modern, rapi, dan responsif.</p>
        </div>
      </div>
    </footer>
  );
}
