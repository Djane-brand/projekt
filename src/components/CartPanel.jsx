import { Link } from "react-router-dom";
import { products, formatPrice } from "../data/products.js";

function CartPanel({ cart, onClose, onChangeQuantity, onRemove }) {
  // Ke každé položce dohledáme údaje o produktu
  const items = cart
    .map((item) => ({ ...item, product: products.find((p) => p.id === item.id) }))
    .filter((item) => item.product);

  const total = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  return (
    <div className="cart_overlay" onClick={onClose}>
      {/* stopPropagation: klik uvnitř panelu ho nezavře */}
      <aside className="cart_panel" onClick={(e) => e.stopPropagation()}>
        <div className="cart_head">
          <h2>Košík</h2>
          <button type="button" aria-label="Zavřít" onClick={onClose}>×</button>
        </div>

        {items.length === 0 && <p>Košík je prázdný.</p>}

        <ul className="cart_list">
          {items.map(({ id, size, quantity, product }) => (
            <li className="cart_item" key={`${id}-${size}`}>
              <img src={product.images[0]} alt={product.name} />
              <div>
                <p>{product.name}</p>
                <p>Velikost: {size}</p>
                <div className="cart_quantity">
                  <button type="button" aria-label="Méně" disabled={quantity <= 1}
                    onClick={() => onChangeQuantity(id, size, quantity - 1)}>−</button>
                  <span>{quantity}</span>
                  <button type="button" aria-label="Více" disabled={quantity >= 99}
                    onClick={() => onChangeQuantity(id, size, quantity + 1)}>+</button>
                </div>
                <button type="button" onClick={() => onRemove(id, size)}>Odebrat</button>
              </div>
              <p>{formatPrice(product.price * quantity)}</p>
            </li>
          ))}
        </ul>

        {items.length > 0 && (
          <div className="cart_footer">
            <p>Součet: {formatPrice(total)}</p>
            <Link to="/checkout" className="cart_pay" onClick={onClose}>ZAPLATIT</Link>
          </div>
        )}
      </aside>
    </div>
  );
}

export default CartPanel;