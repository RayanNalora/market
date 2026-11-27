import { Link } from "react-router-dom";

import "./Footer.css";
import { footerSections, socialLinks } from "../../../data/footerSections";

function SocialIcon({ type }) {
  const icons = {
    instagram: (
      <svg viewBox="0 0 24 24" fill="none">
        <rect
          x="3" y="3" width="18" height="18" rx="5"
          stroke="currentColor" strokeWidth="1.7"
        />
        <circle
          cx="12" cy="12" r="4"
          stroke="currentColor" strokeWidth="1.7"
        />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
      </svg>
    ),

    facebook: (
      <svg viewBox="0 0 24 24" fill="none">
        <path
          d="M14 8H17V4H14C10.7 4 9 6 9 9V11H6V15H9V21H13V15H16L17 11H13V9C13 8.4 13.4 8 14 8Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
    ),

    pinterest: (
      <svg viewBox="0 0 24 24" fill="none">
        <circle
          cx="12" cy="12" r="9"
          stroke="currentColor" strokeWidth="1.5"
        />
        <path
          d="M10 15L12 7C15 6 17 8 16 11C15 14 12 15 11 13L10 18"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    ),

    tiktok: (
      <svg viewBox="0 0 24 24" fill="none">
        <path
          d="M14 4V15.5C14 17.4 12.4 19 10.5 19C8.6 19 7 17.4 7 15.5C7 13.6 8.6 12 10.5 12C11.2 12 11.6 12.2 12 12.4M14 4C14.5 7 16 8.5 19 9"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  };

  return icons[type];
}

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* Shop and other links */}

        {footerSections.map((section) => (
          <div className="footer-column" key={section.id}>
            <h3>{section.title}</h3>

            <ul>
              {section.links.map((link) => (
                <li key={link.name}>
                  <Link to={link.path}>{link.name}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        {/* Social Media */}

        <div className="footer-column footer-social">
          <h3>FOLLOW US</h3>

          <div className="social-icons">
            {socialLinks.map((social) => (
              <a
                href={social.url}
                key={social.id}
                aria-label={social.name}
                target="_blank"
                rel="noreferrer"
              >
                <SocialIcon type={social.icon} />
              </a>
            ))}
          </div>

          <p className="footer-social-text">
            Let's stay connected!
          </p>
        </div>

        {/* Newsletter */}

        <div className="footer-column footer-newsletter">
          <h3>STAY IN THE KNOW</h3>

          <p>
            Sign up for exclusive offers, new arrivals
            and the latest technology updates.
          </p>

          <form className="newsletter-form">
            <input
              type="email"
              placeholder="Enter your email"
              aria-label="Email address"
            />

            <button type="submit">SUBSCRIBE</button>
          </form>
        </div>

      </div>

      {/* Bottom Footer */}

      <div className="footer-bottom">

        <p>
          © {new Date().getFullYear()} NOVA TECH.
          All Rights Reserved.
        </p>

        <div className="footer-legal">
          <Link to="/privacy-policy">Privacy Policy</Link>
          <span>|</span>
          <Link to="/terms">Terms & Conditions</Link>
        </div>

      </div>

    </footer>
  );
}

export default Footer;
