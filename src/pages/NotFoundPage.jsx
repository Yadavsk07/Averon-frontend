import { Link } from "react-router-dom";

function NotFoundPage() {
  return (
    <section className="section-block">
      <div className="shell empty-state">
        <p className="eyebrow">404</p>
        <h1>We couldn’t find that page.</h1>
        <p>The upgraded project uses a smaller set of routes focused on the main site experience.</p>
        <Link className="button button--primary" to="/">
          Go Back Home
        </Link>
      </div>
    </section>
  );
}

export default NotFoundPage;
