import { formatPrix } from "../utilis/format";

const ProductCard = ({ title, price, thumbnail, discountPercentage, stock }) => {
  return (
    <div className="product-card">
      {discountPercentage > 10 && <span className="badge promo">Promo</span>}
      {stock < 10 && <span className="badge stock">Stock limité</span>}
      
      <img src={thumbnail} alt={title} />
      <h3>{title}</h3>
      <p>{formatPrix(price)}</p>
      <button>Ajouter au panier</button>
    </div>
  );
};

export default ProductCard;