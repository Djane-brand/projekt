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
      <div className="header__left">
        <Link to="/" className="header__logo">
          <img src="/images/brand-logos/logo.png" alt="Djané" />
        </Link>

        <nav className="header__nav">
          <NavLink to="/shop">PRODUKTY</NavLink>
          <NavLink to="/">ÚVOD</NavLink>
          <NavLink to="/#o-nas">O NÁS</NavLink>
          <NavLink to="/#kontakt">KONTAKT</NavLink>
          <NavLink to="/#galerie">GALERIE</NavLink>
        </nav>
      </div>

      {/* PRAVÁ ČÁST: hledání + košík */}
      <div className="header__right">
        <form className="header__search" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="HLEDAT"
            value={searchText}
            onChange={(event) => setSearchText(event.target.value)}
          />
          <button type="submit" aria-label="Hledat">
            <img src="/images/icons/search.png" alt="" />
          </button>
        </form>

        <Link to="/cart" className="header__cart" aria-label="Košík">
          <img src="/images/icons/cart.png" alt="" />
          <span className="header__cart-count">{cartCount}</span>
        </Link>
      </div>
    </header>
  );
}

export default Header;