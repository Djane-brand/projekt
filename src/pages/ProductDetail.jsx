import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { products, formatPrice } from "../data/products.js";

const MAX_QUANTITY = 99;

function ProductDetail() {
  const { id } = useParams();
  const product = products.find((p) => p.id === Number(id));

  const [selectedSize, setSelectedSize] = useState(null);
  const [quantity, setQuantity] = useState("1"); // text, aby šlo psát
  const [message, setMessage] = useState("");

  // Zákazník píše číslo: necháme jen číslice, max 2 znaky, max 99
  function changeQuantity(value) {
    const digits = value.replace(/\D/g, "").slice(0, 2);
    setQuantity(
      digits === "" ? "" : String(Math.min(MAX_QUANTITY, Number(digits)))
    );
  }

  // Po opuštění pole: prázdné nebo 0 → vrátí 1
  function fixQuantity() {
    if (Number(quantity) < 1) setQuantity("1");
  }

  // Tlačítka − a +
  function step(amount) {
    const current = Number(quantity) || 1;
    setQuantity(String(Math.min(MAX_QUANTITY, Math.max(1, current + amount))));
  }

  if (!product) {
    return (
      <main className="page">
        <h1>Produkt nenalezen</h1>
        <Link to="/#produkty">Zpět na produkty</Link>
      </main>
    );
  }

  function handleAddToCart() {
    if (!selectedSize) {
      setMessage("Vyberte prosím velikost.");
      return;
    }
    const finalQuantity = Math.max(1, Number(quantity) || 1);
    console.log("Do košíku:", product.name, selectedSize, finalQuantity);
    setMessage("Přidáno (košík doděláme v dalším kroku).");
  }

  return (
    <main className="product-detail">
      <div className="product-detail_gallery">
        {product.images.map((src, index) => (
          <img key={index} src={src} alt={`${product.name} ${index + 1}`} />
        ))}
      </div>

      <div className="product-detail_info">
        <div className="product-detail_sticky">
          <h1>{product.name}</h1>
          <p className="product-detail_price">{formatPrice(product.price)}</p>

          <p className="product-detail_label">Velikost</p>
          <div className="product-detail_sizes">
            {product.sizes.map((item) => (
              <button
                key={item.size}
                type="button"
                disabled={!item.inStock}
                className={selectedSize === item.size ? "size size--active" : "size"}
                onClick={() => {
                  setSelectedSize(item.size);
                  setMessage("");
                }}
              >
                {item.size}
              </button>
            ))}
          </div>

          <div className="product-detail_buy">
            <div className="quantity">
              <button type="button" aria-label="Méně" onClick={() => step(-1)}>
                −
              </button>
              <input
                type="text"
                inputMode="numeric"
                maxLength={2}
                aria-label="Množství"
                value={quantity}
                onChange={(e) => changeQuantity(e.target.value)}
                onBlur={fixQuantity}
              />
              <button type="button" aria-label="Více" onClick={() => step(1)}>
                +
              </button>
            </div>

            <button type="button" className="add-to-cart" onClick={handleAddToCart}>
              Přidat do košíku
            </button>
          </div>

          {message && <p className="product-detail_message">{message}</p>}
        </div>
      </div>
    </main>
  );
}

export default ProductDetail;