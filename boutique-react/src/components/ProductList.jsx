import ProductCard from "./ProductCard";

const ProductList = ({ produits }) => {
  if (!produits || produits.length === 0) {
    return <p className="no-product">Aucun produit</p>;
  }

  return (
    <div className="product-list">
      {produits.map((produit) => (
        <ProductCard
          key={produit.id}
          title={produit.title}
          price={produit.price}
          thumbnail={produit.thumbnail}
          discountPercentage={produit.discountPercentage}
          stock={produit.stock}
        />
      ))}
    </div>
  );
};

export default ProductList;