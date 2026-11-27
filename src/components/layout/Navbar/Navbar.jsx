import { useState } from "react";
import { NavLink } from "react-router-dom";
import "./Navbar.css";

const navLinks = [
  { title: "Home", path: "/" },
  { title: "Shop", path: "/shop" },
  { title: "New Arrivals", path: "/#new-arrivals" },
  { title: "Offers", path: "/#offers" },
  { title: "About Us", path: "/about" },
  { title: "Contact", path: "/contact" },
];

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <header className="navbar">
      <div className="navbar-container">

        {/* Logo */}
        <NavLink to="/" className="navbar-logo">
          NOVA<span>TECH</span>
          <span className="logo-dot">.</span>
        </NavLink>

        {/* Desktop Navigation */}
        <nav className="navbar-links">
          {navLinks.map((link) => (
            <NavLink
              to={link.path}
              key={link.path}
              end
              className={({ isActive }) =>
                isActive && !
              link.path.includes("#") ? "nav-link active" : "nav-link"
              }
            >
              {link.title}
            </NavLink>
          ))}
        </nav>

        {/* Navbar Actions */}
        <div className="navbar-actions">

          {/* Search */}
          <button className="nav-icon" aria-label="Search">
            <svg viewBox="0 0 24 24">
              <circle cx="10.8" cy="10.8" r="6.8" />
              <path d="m16 16 5 5" />
            </svg>
          </button>

          {/* Wishlist */}
          <NavLink
            to="/wishlist"
            className="nav-icon"
            aria-label="Wishlist"
          >
            <svg viewBox="0 0 24 24">
              <path d="M20.8 8.6c0 4.1-8.8 10-8.8 10s-8.8-5.9-8.8-10A4.7 4.7 0 0 1 12 6.2a4.7 4.7 0 0 1 8.8 2.4Z" />
            </svg>
            <span className="icon-badge">0</span>
          </NavLink>

          {/* Account */}
          <NavLink
            to="/login"
            className="nav-icon"
            aria-label="Account"
          >
            <svg viewBox="0 0 24 24">
              <circle cx="12" cy="8" r="4" />
              <path d="M4 21a8 8 0 0 1 16 0" />
            </svg>
          </NavLink>

          {/* Cart */}
          <NavLink
            to="/cart"
            className="nav-icon"
            aria-label="Shopping Cart"
          >
            <svg viewBox="0 0 24 24">
              <path d="M3 3h2l2.5 12h11l2-9H6" />
              <circle cx="9" cy="20" r="1" />
              <circle cx="18" cy="20" r="1" />
            </svg>
            <span className="icon-badge">0</span>
          </NavLink>

        </div>

        {/* Mobile Menu Button */}
        <button
          className={`menu-toggle ${isMenuOpen ? "menu-active" : ""}`}
          onClick={toggleMenu}
          aria-expanded={isMenuOpen}
          aria-label="Toggle navigation menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

      </div>

      {/* Mobile Navigation */}
      <nav
        className={`mobile-navigation ${
          isMenuOpen ? "is-open" : ""
        }`}
      >
        {navLinks.map((link) => (
          <NavLink
            to={link.path}
            key={link.path}
            end
            className={({ isActive }) =>
              isActive  && !
            link.path.includes("#") ? "mobile-nav-link active" : "mobile-nav-link"
            }
            onClick={closeMenu}
          >
            {link.title}
          </NavLink>
        ))}

        <div className="mobile-actions">
          <NavLink to="/wishlist" onClick={closeMenu}>
            Wishlist
          </NavLink>

          <NavLink to="/login" onClick={closeMenu}>
            My Account
          </NavLink>

          <NavLink to="/cart" onClick={closeMenu}>
            Shopping Cart
          </NavLink>
        </div>
      </nav>

    </header>
  );
}

export default Navbar;
