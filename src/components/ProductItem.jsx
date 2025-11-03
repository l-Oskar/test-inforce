import { Link } from "react-router-dom";
import { useLocation } from "react-router-dom";

const ProductItem = ({ product, onDelete, onEdit }) => {
  const location = useLocation();
  const isProductPage = location.pathname.startsWith("/product/");

  return (
    <>
      <div className="product-item">
        <img src={product?.imageUrl} alt={product?.imageUrl} />

        <div className="product-info">
          <h3 className="product-name">{product.name}</h3>
          <div className="product-details">
            <div className="detail-item">
              <span className="label">Count: </span>
              <span className="value">{product.count}</span>
            </div>
            <div className="detail-item">
              <span className="label">Size: </span>
              <span className="value">
                {product.size?.width} x {product.size?.height}
              </span>
            </div>
            <div className="detail-item">
              <span className="label">Weight: </span>
              <span className="value">{product.weight}</span>
            </div>
          </div>
          <div className="product-actions">
            {!isProductPage ? (
              <>
                <Link
                  className="btn btn-secondary btn-sm"
                  to={`product/${product.id}`}
                >
                  Details
                </Link>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => onDelete(product.id, product.name)}
                >
                  Delete
                </button>
              </>
            ) : (
              <>
                <button
                  className="btn btn-secondary btn-sm"
                  onClick={() => onEdit(product.id, product.name)}
                >
                  Edit
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default ProductItem;
