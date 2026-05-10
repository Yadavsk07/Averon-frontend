import { Link } from "react-router-dom";

function BrandLogo({ to = "/", className = "" }) {
  return (
    <Link className={`brand ${className}`.trim()} to={to} aria-label="Averon Luxe home">
      <img className="brand__image" src="/assets/Logo.png" alt="" aria-hidden="true" />
      <span className="brand__name" aria-hidden="true">
        <span className="brand__name-averon">Averon</span>
        <span className="brand__name-luxe">Luxe</span>
      </span>
    </Link>
  );
}

export default BrandLogo;
