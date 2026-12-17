import { Link } from "react-router-dom";

function NotFound() {
  return (
    <main className="coming-soon" role="main">
      <h1>404 - Page not found</h1>
      <p>The page you are looking for does not exist.</p>
      <Link className="btn btn-primary" to="/">Go to Home</Link>
    </main>
  );
}

export default NotFound;
