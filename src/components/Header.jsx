import { NavLink } from "react-router-dom";
import BrandLogo from "./BrandLogo";

const navItems = [
  { label: "Home", to: "/" },
  { label: "Designs", to: "/#designs" },
  { label: "Process", to: "/#process" },
  { label: "FAQ", to: "/faq" },
  { label: "About", to: "/about" }
];

function Header({
  isScrolled,
  isMobileMenuOpen,
  setIsMobileMenuOpen,
  onOpenConsultation
}) {
  return (
    <>
      <header className={`site-header ${isScrolled ? "scrolled" : ""}`}>
        <div className="shell site-header__inner">
          <BrandLogo />

          <nav className="site-nav" aria-label="Main navigation">
            {navItems.map((item) =>
              item.to.includes("/#") ? (
                <a key={item.label} href={item.to} className="nav-link">
                  {item.label}
                </a>
              ) : (
                <NavLink
                  key={item.label}
                  to={item.to}
                  className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
                >
                  {item.label}
                </NavLink>
              )
            )}
          </nav>

          <div className="site-header__actions">
            <button className="button button--primary" type="button" onClick={onOpenConsultation}>
              Book Consultation
            </button>
            <button
              type="button"
              className={`menu-toggle ${isMobileMenuOpen ? "active" : ""}`}
              aria-label="Toggle menu"
              aria-expanded={isMobileMenuOpen}
              onClick={() => setIsMobileMenuOpen((value) => !value)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <div className={`mobile-drawer ${isMobileMenuOpen ? "open" : ""}`}>
        <div className="mobile-drawer__panel">
          <div className="mobile-drawer__header">
            <BrandLogo className="brand--drawer" />
            <button
              type="button"
              className="icon-button"
              aria-label="Close menu"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              ×
            </button>
          </div>

          <div className="mobile-drawer__links">
            {navItems.map((item) =>
              item.to.includes("/#") ? (
                <a
                  key={item.label}
                  href={item.to}
                  className="mobile-link"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.label}
                </a>
              ) : (
                <NavLink
                  key={item.label}
                  to={item.to}
                  className={({ isActive }) => `mobile-link ${isActive ? "active" : ""}`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.label}
                </NavLink>
              )
            )}
          </div>

          <button className="button button--primary button--full" type="button" onClick={onOpenConsultation}>
            Start Your Project
          </button>
        </div>
      </div>
    </>
  );
}

export default Header;
