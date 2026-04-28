import { Link } from "react-router-dom";
import BrandLogo from "./BrandLogo";
import { contactDetails, designCategories } from "../data/siteData";

function Footer({ onOpenConsultation }) {
  return (
    <footer className="site-footer" id="contact">
      <div className="shell site-footer__grid">
        <div className="footer-panel footer-panel--brand">
          <BrandLogo />
          <p>
            Premium interiors for kitchens, bedrooms, wardrobes, and living spaces with a
            design-led process that keeps decisions clear.
          </p>
          <button className="button button--primary" type="button" onClick={onOpenConsultation}>
            Talk To A Designer
          </button>
        </div>

        <div className="footer-panel">
          <h3>Explore</h3>
          <div className="footer-links">
            {designCategories.map((category) => (
              <Link key={category.slug} to={`/designs/${category.slug}`}>
                {category.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="footer-panel">
          <h3>Company</h3>
          <div className="footer-links">
            <Link to="/about">About Us</Link>
            <Link to="/faq">FAQ</Link>
            <a href="/#process">Process</a>
            <a href="/#testimonials">Testimonials</a>
          </div>
        </div>

        <div className="footer-panel">
          <h3>Contact</h3>
          <div className="footer-contact">
            <a href={`mailto:${contactDetails.email}`}>{contactDetails.email}</a>
            <a href={`tel:${contactDetails.primaryPhone.replace(/\s+/g, "")}`}>
              {contactDetails.primaryPhone}
            </a>
            <a href={`tel:${contactDetails.secondaryPhone.replace(/\s+/g, "")}`}>
              {contactDetails.secondaryPhone}
            </a>
            <p>Bespoke interiors across modular kitchens, bedrooms, wardrobes, and living rooms.</p>
          </div>
        </div>
      </div>

      <div className="shell site-footer__bottom">
        <p>© 2026 Averon Luxe. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
