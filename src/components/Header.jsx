import { useState, useEffect } from "react";
import { Link, useNavigate, useSearchParams, useLocation } from "react-router-dom";

function Header({ cartCount, onCartClick }) {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  // Podle adresy poznáme, kde právě jsme
  const { pathname, hash } = useLocation();
  const isHome = pathname === "/";

  function activeClass(isActive) {
    return isActive ? "active" : "";
  }

  // Text, který zákazník píše do vyhledávání
  const [searchText, setSearchText] = useState("");

  // Políčko se srovná s adresou (např. po zrušení hledání se vymaže)
  useEffect(() => {
    setSearchText(searchParams.get("hledat") || "");
  }, [searchParams]);

  // Spustí se po stisku Enter nebo kliknutí na lupu
  function handleSearch(event) {
    event.preventDefault();
    const text = searchText.trim();

    if (text) {
      navigate(`/?hledat=${encodeURIComponent(text)}#produkty`);
    } else {
      navigate("/#produkty");
    }
  }

  return (
    <header className="header">
      {/* LEVÁ ČÁST: logo + odkazy */}
      <div className="header_left">
        <Link to="/" className="header_logo">
          <img src="/brand-logos/logoweb.png" alt="Djané" />
        </Link>

        <nav className="header_nav">
          <Link to="/#produkty" className={activeClass((isHome && hash === "#produkty") || pathname.startsWith("/produkt/"))}>Produkty</Link>
          <Link to="/#uvod" className={activeClass(isHome && (hash === "" || hash === "#uvod"))}>Úvod</Link>
          <Link to="/o-nas" className={activeClass(pathname === "/o-nas")}>O nás</Link>
          <Link to="/#galerie" className={activeClass(isHome && hash === "#galerie")}>Galerie</Link>
          <Link to="/kontakt" className={activeClass(pathname === "/kontakt")}>Kontakt</Link>
          <Link to="/dotaznik" className={activeClass(pathname === "/dotaznik")}>Dotazník</Link>
        </nav>
      </div>

      {/* PRAVÁ ČÁST: hledání + košík */}
      <div className="header_right">
        <form className="header_search" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="HLEDAT"
            value={searchText}
            onChange={(event) => setSearchText(event.target.value)}
          />
          <button type="submit" aria-label="Hledat">
            <img src="/icons/lupa.png" alt="" />
          </button>
        </form>

        <button type="button" className="header_cart" aria-label="Košík" onClick={onCartClick}>
          <img src="/icons/ikona kosik.png" alt="" />
          {cartCount > 0 && <span className="header_cart-count">{cartCount}</span>}
        </button>
      </div>
    </header>
  );
}

export default Header;