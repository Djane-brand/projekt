import { Link } from "react-router-dom";

function OrderSuccess() {
  return (
    <main className="success">
      <img className="success_paper" src="/images/shapes/paper-success.png" alt="" />
      <div className="success_content">
        <h1>Platba proběhla úspěšně</h1>
        <p className="success_thanks">Děkujeme za váš nákup.</p>
        <p>předpokládané doručení do 2-3 pracovních dní</p>
        <img className="success_check" src="/images/shapes/check.png" alt="" />
        <Link to="/">zpět na hlavní stránku</Link>
      </div>
    </main>
  );
}

export default OrderSuccess;