import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts, deleteProduct } from "../store/productsSlice";
import ProductList from "../components/ProductList";
import Modal from "../components/Modal";
import ProductForm from "../components/ProductForm";
import { useConfirmationModal } from "../components/ConfirmationModal";

const ProductListPage = () => {
  const dispatch = useDispatch();
  const { items: products } = useSelector((state) => state.products);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [sortBy, setSortBy] = useState("name");

  const { showConfirmation, ConfirmationModal: DeleteConfirmationModal } =
    useConfirmationModal();

  // ✅ Виправлено - тільки при монтажі компонента
  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]); // ❌ Видалено products.length

  const sortedProducts = [...products].sort((a, b) => {
    if (sortBy === "name") {
      return a.name.localeCompare(b.name);
    } else if (sortBy === "count") {
      return a.count - b.count;
    }
    return 0;
  });

  const handleDeleteClick = (productId, productName) => {
    showConfirmation({
      title: "Confirm delete",
      message: `Delete item ${productName}?`,
      confirmText: "Delete",
      onConfirm: () => {
        dispatch(deleteProduct(productId));
        // ✅ Продукти автоматично оновляться через Redux
      },
    });
  };

  return (
    <div className="product-list-page">
      <div className="page-header">
        <h2>All products</h2>
        <div className="controls">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="sort-select">
            <option value="name">Sort by Name</option>
            <option value="count">Sort by Count</option>
          </select>
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="btn btn-primary">
            Add Product
          </button>
        </div>
      </div>

      <ProductList products={sortedProducts} onDelete={handleDeleteClick} />

      {isAddModalOpen && (
        <Modal onClose={() => setIsAddModalOpen(false)}>
          <ProductForm
            onClose={() => {
              setIsAddModalOpen(false);
            }}
          />
        </Modal>
      )}

      <DeleteConfirmationModal />
    </div>
  );
};

export default ProductListPage;
