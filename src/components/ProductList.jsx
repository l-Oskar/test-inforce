import ProductItem from "./ProductItem";

const ProductList = ({ products, onDelete }) => {
  if (products.length === 0) {
    return <h3>No Products found</h3>;
  }
  return (
    <div className="product-list">
      {products.map((p) => (
        <ProductItem key={p.id} product={p} onDelete={onDelete} />
      ))}
    </div>
  );
};

export default ProductList;
