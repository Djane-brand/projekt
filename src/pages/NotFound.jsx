import { Link } from "react-router-dom";

function NotFound() {
  return (
    <main className="page">
      <h1>404</h1>
      <p>Tato stránka neexistuje.</p>
      <Link to="/">Zpět na úvod</Link>
    </main>
  );
}

export default NotFound;