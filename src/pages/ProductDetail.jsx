import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { products } from "../data/products.js";

function ProductDetail() {
  const { id } = useParams();
  const product = products.find((p) => p.id === Number(id));

  const [selectedSize, setSelectedSize] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState("");

  if (!product) {
    return (
      <main className="page">
        <h1>Produkt nenalezen</h1>
        <Link to="/shop">Zpět do obchodu</Link>
      </main>
    );
  }

  function handleAddToCart() {
    if (!selectedSize) {
      setMessage("Vyberte prosím velikost.");
      return;
    }
    console.log("Do košíku:", product.name, selectedSize, quantity);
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
        <h1>{product.name}</h1>
        <p className="product-detail_price">{product.price},00 Kč</p>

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
            <button type="button" onClick={() => setQuantity(Math.max(1, quantity - 1))}>
              −
            </button>
            <span>{quantity}</span>
            <button type="button" onClick={() => setQuantity(quantity + 1)}>
              +
            </button>
          </div>

          <button type="button" className="add-to-cart" onClick={handleAddToCart}>
            Přidat do košíku
          </button>
        </div>

        {message && <p className="product-detail_message">{message}</p>}
      </div>
    </main>
  );
}

export default ProductDetail;