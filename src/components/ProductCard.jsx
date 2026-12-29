import { Link } from "react-router-dom";
import { formatPrice } from "../data/products.js";

function ProductCard({ id, name, price, image }) {
  return (
    <Link to={`/produkt/${id}`} className="product-card">
      <div className="product-card_image">
        {image && <img src={image} alt={name} />}
      </div>
      <div className="product-card_info">
        <span>{name}</span>
        <span>{formatPrice(price)}</span>
      </div>
    </Link>
  );
}

export default ProductCard;