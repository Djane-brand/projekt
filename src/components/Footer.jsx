import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer_top">
        <div className="footer_info">
          <h3 className="footer_title">INFORMACE</h3>
          <p>Obchodní název: Djané</p>
          <p>Telefonní číslo: 111 222 333</p>
          <p>E-mail: djane@gmail.com</p>
          <p>Fyzická adresa: Shrekova bažina 67 , 280 02 , Czechia</p>

          <iframe
            className="footer_map"
            title="Mapa sídla Djané"
            src="https://www.google.com/maps?q=V%C3%BDchodo%C4%8Desk%C3%A9+divadlo+Pardubice&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        <div className="footer_cta">
          <p>Budeme rádi za vyplnění dotazníku.</p>
          <Link to="/dotaznik" className="footer_button">
            pokračovat na dotazník
          </Link>
        </div>
      </div>

      <div className="footer_bottom">
        <p className="footer_copy">© 2026 Djané</p>
        <a
          className="footer_instagram"
          href="https://www.instagram.com/djane.original"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img src="../../public/icons/ig logo.png" alt="" />
          djane.original
        </a>
      </div>
    </footer>
  );
}

export default Footer;