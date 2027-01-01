import { Link } from "react-router-dom";

function OrderSuccess() {
  return (
    <main className="success">
      <h1>PLATBA PROBĚHLA ÚSPĚŠNĚ</h1>
      <p>Děkujeme za váš nákup.</p>
      <p>předpokládané doručení do 2-3 pracovních dní</p>
      <Link to="/">zpět na hlavní stránku</Link>
    </main>
  );
}

export default OrderSuccess;