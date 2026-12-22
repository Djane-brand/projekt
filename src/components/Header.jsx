import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";

function Header() {
  // Zatím natvrdo 0. Později ho propojíme se skutečným košíkem.
  const cartCount = 0;

  // Text, který zákazník píše do vyhledávání
  const [searchText, setSearchText] = useState("");
  const navigate = useNavigate();

  // Spustí se po stisku Enter nebo kliknutí na lupu
  function handleSearch(event) {
    event.preventDefault(); // zabrání znovunačtení stránky
    navigate(`/shop?hledat=${searchText}`);
  }

  return (
    <header className="header">
      {/* LEVÁ ČÁST: logo + odkazy */}
      <div className="header_left">
        <Link to="/" className="header_logo">
          <img src="../../public/brand-logos/logoweb.png" alt="Djané" />
        </Link>

        <nav className="header_nav">
          <NavLink to="/shop">Produkty</NavLink>
          <Link to="/">Úvod</Link>
          <Link to="/#o-nas">O nás</Link>
          <Link to="/#galerie">Galerie</Link>
          <Link to="/kontakt">Kontakt</Link>
          <Link to="/dotaznik">Dotazník</Link>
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
            <img src="../../public/icons/lupa.png" alt="" />
          </button>
        </form>

        <Link to="/cart" className="header_cart" aria-label="Košík">
          <img src="../../public/icons/ikona kosik.png" alt="" />
          <span className="header_cart-count">{cartCount}</span>
        </Link>
      </div>
    </header>
  );
}

export default Header;