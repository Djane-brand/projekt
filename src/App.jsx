import { Routes, Route } from "react-router-dom";
import Header from "./components/Header.jsx";
import ScrollToHash from "./components/ScrollToHash.jsx";
import Home from "./pages/Home.jsx";
import Shop from "./pages/Shop.jsx";
import ProductDetail from "./pages/ProductDetail.jsx";
import Contact from "./pages/Contact.jsx";
import Questionnaire from "./pages/Questionnaire.jsx";
import NotFound from "./pages/NotFound.jsx";

function App() {
  return (
    <>
      <ScrollToHash />
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/produkt/:id" element={<ProductDetail />} />
        <Route path="/kontakt" element={<Contact />} />
        <Route path="/dotaznik" element={<Questionnaire />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App;