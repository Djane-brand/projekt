import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header.jsx";
import ScrollToHash from "./components/ScrollToHash.jsx";
import CartPanel from "./components/CartPanel.jsx";
import Home from "./pages/Home.jsx";
import ProductDetail from "./pages/ProductDetail.jsx";
import Contact from "./pages/Contact.jsx";
import Questionnaire from "./pages/Questionnaire.jsx";
import OrderSuccess from "./pages/OrderSuccess.jsx";
import NotFound from "./pages/NotFound.jsx";
import Footer from "./components/Footer.jsx";

const CART_KEY = "djaneKosik";

// Načte uložený košík, jinak vrátí prázdný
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

  // Po každé změně košík uloží
  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }, [cart]);

  // Je to stejný produkt ve stejné velikosti?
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

  // Po "zaplacení" vyprázdní a zavře košík
  function handlePaid() {
    setCart([]);
    setIsCartOpen(false);
  }

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <>
      <ScrollToHash />
      <Header cartCount={cartCount} onCartClick={() => setIsCartOpen(true)} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/produkt/:id" element={<ProductDetail onAddToCart={addToCart} />} />
        <Route path="/kontakt" element={<Contact />} />
        <Route path="/dotaznik" element={<Questionnaire />} />
        <Route path="/objednavka" element={<OrderSuccess />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />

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