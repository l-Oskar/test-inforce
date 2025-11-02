import { useSelector, useDispatch } from "react-redux";
import { useParams } from "react-router-dom";
import ProductItem from "../components/ProductItem";
import { useEffect, useState } from "react";
import { fetchProducts, deleteProduct } from "../store/productsSlice";
import { useConfirmationModal } from "../components/ConfirmationModal";
import ProductForm from "../components/ProductForm";
import Modal from "../components/Modal";

const ProductDetailPage = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const product = useSelector((state) =>
    state.products.items.find((item) => item.id === id)
  );
  const { showConfirmation, ConfirmationModal } = useConfirmationModal();
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const handleEditClick = () => {
    setIsEditModalOpen(true);
  };

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  if (!product) {
    return (
      <div>
        <p>Product not found</p>
      </div>
    );
  }
  return (
    <div>
      <div className="page-header">
        <h2>Product detail</h2>
      </div>
      <ProductItem product={product} onEdit={handleEditClick} />
      {isEditModalOpen && (
        <Modal onClose={() => setIsEditModalOpen(false)}>
          <ProductForm
            product={product}
            onClose={() => setIsEditModalOpen(false)}
          />
        </Modal>
      )}
      <ConfirmationModal />
    </div>
  );
};

export default ProductDetailPage;
