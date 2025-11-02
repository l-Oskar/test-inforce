import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { createProduct, updateProduct } from "../store/productsSlice";

const ProductForm = ({ product, onClose }) => {
  const dispatch = useDispatch();
  const isEditing = !!product;

  const [formData, setFormData] = useState({
    name: product?.name || "",
    imageUrl: product?.imageUrl || "",
    count: product?.count || "",
    width: product?.size?.width || "",
    height: product?.size?.height || "",
    weight: product?.weight || "",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.imageUrl.trim()) newErrors.imageUrl = "Image URL is required";
    if (!formData.count || formData.count < 0)
      newErrors.count = "Count must be positive";
    if (!formData.width || formData.width < 0)
      newErrors.width = "Width must be positive";
    if (!formData.height || formData.height < 0)
      newErrors.height = "Height must be positive";
    if (!formData.weight.trim()) newErrors.weight = "Weight is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);

    try {
      // normalize product data for both create and update
      const productData = {
        name: formData.name,
        imageUrl: formData.imageUrl,
        count: parseInt(formData.count, 10) || 0,
        size: {
          width: parseInt(formData.width, 10) || 0,
          height: parseInt(formData.height, 10) || 0,
        },
        weight: formData.weight,
        comments: product?.comments || [],
      };

      if (product) {
        await dispatch(
          updateProduct({ id: product.id, ...productData })
        ).unwrap();
      } else {
        await dispatch(createProduct(productData)).unwrap();
      }

      onClose();
    } catch (error) {
      console.error("Failed to add product:", error);
      alert("Failed to add product. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="product-form">
      <h2>{isEditing ? "Edit Product" : "Add New Product"}</h2>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Product Name *</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className={errors.name ? "error" : ""}
          />
          {errors.name && <span className="error-text">{errors.name}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="imageUrl">Image URL *</label>
          <input
            type="url"
            id="imageUrl"
            name="imageUrl"
            value={formData.imageUrl}
            onChange={handleChange}
            className={errors.imageUrl ? "error" : ""}
          />
          {errors.imageUrl && (
            <span className="error-text">{errors.imageUrl}</span>
          )}
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="count">Count *</label>
            <input
              type="number"
              id="count"
              name="count"
              value={formData.count}
              onChange={handleChange}
              min="0"
              className={errors.count ? "error" : ""}
            />
            {errors.count && <span className="error-text">{errors.count}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="weight">Weight *</label>
            <input
              type="text"
              id="weight"
              name="weight"
              value={formData.weight}
              onChange={handleChange}
              placeholder="200g"
              className={errors.weight ? "error" : ""}
            />
            {errors.weight && (
              <span className="error-text">{errors.weight}</span>
            )}
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="width">Width (px) *</label>
            <input
              type="number"
              id="width"
              name="width"
              value={formData.width}
              onChange={handleChange}
              min="0"
              className={errors.width ? "error" : ""}
            />
            {errors.width && <span className="error-text">{errors.width}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="height">Height (px) *</label>
            <input
              type="number"
              id="height"
              name="height"
              value={formData.height}
              onChange={handleChange}
              min="0"
              className={errors.height ? "error" : ""}
            />
            {errors.height && (
              <span className="error-text">{errors.height}</span>
            )}
          </div>
        </div>

        <div className="form-actions">
          <button
            type="button"
            onClick={onClose}
            className="btn btn-secondary"
            disabled={isSubmitting}>
            Cancel
          </button>
          <button
            type="submit"
            className="btn btn-primary"
            disabled={isSubmitting}>
            {isSubmitting
              ? "Saving..."
              : isEditing
                ? "Update Product"
                : "Add Product"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ProductForm;
