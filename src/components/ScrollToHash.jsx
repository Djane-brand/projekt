import { useEffect } from "react";
import { useLocation } from "react-router-dom";

function ScrollToHash() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      // je tam #něco → najdi element s tím id a doposkroluj na něj
      const element = document.getElementById(hash.slice(1));
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      // žádný hash → nahoru na začátek stránky
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return null; // nic nevykresluje, jen "hlídá" adresu
}

export default ScrollToHash;