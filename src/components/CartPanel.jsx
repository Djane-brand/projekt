import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { products, formatPrice } from "../data/products.js";

function CartPanel({ cart, onClose, onChangeQuantity, onRemove, onPaid }) {
  const [isPaying, setIsPaying] = useState(false);
  const navigate = useNavigate();

  // Po kliknutí na ZAPLATIT počkáme 3 s a přejdeme na potvrzení
  useEffect(() => {
    if (!isPaying) return;

    const timer = setTimeout(() => {
      onPaid();
      navigate("/objednavka");
    }, 3000);

    // Když se košík zavře dřív, platba se zruší
    return () => clearTimeout(timer);
  }, [isPaying]);

  // Ke každé položce dohledáme údaje o produktu
  const items = cart
    .map((item) => ({ ...item, product: products.find((p) => p.id === item.id) }))
    .filter((item) => item.product);

  const total = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  return (
    <div className="cart_overlay" onClick={onClose}>
      {/* stopPropagation: klik uvnitř panelu ho nezavře */}
      <aside className="cart_panel" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="cart_close" aria-label="Zavřít" onClick={onClose}>×</button>
        <h2 className="cart_title">Košík</h2>

        <ul className={isPaying ? "cart_list cart_list--locked" : "cart_list"}>
          {items.length === 0 && <li>Košík je prázdný.</li>}

          {items.map(({ id, size, quantity, product }) => (
            <li className="cart_item" key={`${id}-${size}`}>
              <img className="cart_image" src={product.images[0]} alt={product.name} />

              <div className="cart_info">
                <p className="cart_name">{product.name}</p>
                <p>{size}</p>
                {/* cena za všechny kusy této položky */}
                <p>{formatPrice(product.price * quantity)}</p>
              </div>

              <div className="cart_quantity">
                <button type="button" aria-label={quantity === 1 ? "Odebrat" : "Méně"}
                  onClick={() =>
                    quantity === 1 ? onRemove(id, size) : onChangeQuantity(id, size, quantity - 1)
                  }>−</button>
                <span>{quantity}</span>
                <button type="button" aria-label="Více" disabled={quantity >= 99}
                  onClick={() => onChangeQuantity(id, size, quantity + 1)}>+</button>
              </div>
            </li>
          ))}
        </ul>

        {items.length > 0 && (
          <>
            <div className="cart_total">
              <span>součet</span>
              <span className="cart_sum">{formatPrice(total)}</span>
            </div>
            <div className="cart_footer">
              <button type="button" className="cart_pay" disabled={isPaying}
                onClick={() => setIsPaying(true)}>
                {isPaying ? <span className="cart_spinner" aria-label="Platba probíhá"></span> : "ZAPLATIT"}
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}

export default CartPanel;