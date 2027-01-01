import { useState, useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Header from "./components/Header.jsx";
import ScrollToHash from "./components/ScrollToHash.jsx";
import CartPanel from "./components/CartPanel.jsx";
import Home from "./pages/Home.jsx";
import ProductDetail from "./pages/ProductDetail.jsx";
import Contact from "./pages/Contact.jsx";
import Questionnaire from "./pages/Questionnaire.jsx";
import OrderSuccess from "./pages/OrderSuccess.jsx";
import Team from "./pages/Team.jsx";
import Person from "./pages/Person.jsx";
import NotFound from "./pages/NotFound.jsx";
import Footer from "./components/Footer.jsx";

const CART_KEY = "djaneKosik";

function readCart() {
  try {
    const data = JSON.parse(localStorage.getItem(CART_KEY));
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

function App() {
  const [cart, setCart] = useState(readCart);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const location = useLocation();

  // Adresy /o-nas/něco jsou microsites
  const isMicrosite = location.pathname.startsWith("/o-nas/");

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }, [cart]);

  function isSame(item, id, size) {
    return item.id === id && item.size === size;
  }

  function addToCart(id, size, quantity) {
    setCart((current) => {
      if (current.some((item) => isSame(item, id, size))) {
        return current.map((item) =>
          isSame(item, id, size)
            ? { ...item, quantity: Math.min(99, item.quantity + quantity) }
            : item
        );
      }
      return [...current, { id, size, quantity }];
    });
  }

  function changeQuantity(id, size, quantity) {
    setCart((current) =>
      current.map((item) =>
        isSame(item, id, size)
          ? { ...item, quantity: Math.min(99, Math.max(1, quantity)) }
          : item
      )
    );
  }

  function removeItem(id, size) {
    setCart((current) => current.filter((item) => !isSame(item, id, size)));
  }

  function handlePaid() {
    setCart([]);
    setIsCartOpen(false);
  }

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <>
      <ScrollToHash />
      {!isMicrosite && <Header cartCount={cartCount} onCartClick={() => setIsCartOpen(true)} />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/produkt/:id" element={<ProductDetail onAddToCart={addToCart} />} />
        <Route path="/o-nas" element={<Team />} />
        <Route path="/o-nas/:slug" element={<Person />} />
        <Route path="/kontakt" element={<Contact />} />
        <Route path="/dotaznik" element={<Questionnaire />} />
        <Route path="/objednavka" element={<OrderSuccess />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      {!isMicrosite && <Footer />}

      {isCartOpen && (
        <CartPanel
          cart={cart}
          onClose={() => setIsCartOpen(false)}
          onChangeQuantity={changeQuantity}
          onRemove={removeItem}
          onPaid={handlePaid}
        />
      )}
    </>
  );
}

export default App;