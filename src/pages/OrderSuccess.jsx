import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

function OrderSuccess() {
  const [leaving, setLeaving] = useState(false);
  const navigate = useNavigate();

  // Po kliknutí počkáme 0,3 s, než obsah zmizí
  useEffect(() => {
    if (!leaving) return;
    const timer = setTimeout(() => navigate("/"), 300);
    return () => clearTimeout(timer);
  }, [leaving]);

  function handleBack(event) {
    event.preventDefault();
    setLeaving(true);
  }

  return (
    <main className={leaving ? "success success--leaving" : "success"}>
      <img className="success_paper" src="/images/shapes/paper-success.png" alt="" />
      <div className="success_content">
        <h1>Platba proběhla úspěšně</h1>
        <p className="success_thanks">Děkujeme za váš nákup.</p>
        <p>předpokládané doručení do 2-3 pracovních dní</p>
        <img className="success_check" src="/images/shapes/check.png" alt="" />
        <Link to="/" onClick={handleBack}>zpět na hlavní stránku</Link>
      </div>
    </main>
  );
}

export default OrderSuccess;