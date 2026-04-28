import { Link } from "react-router-dom";

function BrandLogo({ to = "/", className = "" }) {
  return (
    <Link className={`brand ${className}`.trim()} to={to} aria-label="Averon Luxe home">
      <img className="brand__image" src="/assets/Averon Logo.png" alt="Averon Luxe" />
    </Link>
  );
}

export default BrandLogo;
