import React, { useState } from "react";
import Swal from "sweetalert2";
import "../pages_css/addItem.css";

export default function AddItem() {
  const [formData, setFormData] = useState({
    brand: "",
    model: "",
    productDescription: "",
    price: "",
    category: "",
    quantity: "",
    images: []
  });

  const categories = [
    "Mobile",
    "Mobile Accessories",
    "Laptop",
    "Computer",
    "Computer Accessories",
    "Others"
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);

    // Check if adding these files would exceed maximum
    if (formData.images.length + files.length > 6) {
      Swal.fire({
        icon: 'error',
        title: 'Too many images',
        text: 'You can only upload up to 6 images maximum.'
      });
      return;
    }

    const newImages = files.map(file => ({
      file,
      preview: URL.createObjectURL(file)
    }));

    setFormData(prevState => ({
      ...prevState,
      images: [...prevState.images, ...newImages]
    }));
  };

  const removeImage = (index) => {
    const newImages = formData.images.filter((_, i) => i !== index);
    setFormData(prevState => ({
      ...prevState,
      images: newImages
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Basic validation
    if (!formData.brand || !formData.model || !formData.price || !formData.category || !formData.quantity) {
      Swal.fire({
        icon: 'error',
        title: 'Missing Information',
        text: 'Please fill in all required fields.'
      });
      return;
    }

    // Here you would typically send the data to your backend
    console.log('Form Data:', formData);

    Swal.fire({
      icon: 'success',
      title: 'Item Added!',
      text: 'Your item has been successfully added.',
      confirmButtonText: 'OK'
    }).then(() => {
      // Reset form after success
      handleClear();
    });
  };

  const handleClear = () => {
    Swal.fire({
      title: 'Are you sure?',
      text: "This will clear all the form data!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Yes, clear it!',
      cancelButtonText: 'Cancel'
    }).then((result) => {
      if (result.isConfirmed) {
        // Clear all images URLs to avoid memory leaks
        formData.images.forEach(image => URL.revokeObjectURL(image.preview));

        setFormData({
          brand: "",
          model: "",
          productDescription: "",
          price: "",
          category: "",
          quantity: "",
          images: []
        });

        // Also clear file input
        const fileInput = document.querySelector('input[type="file"]');
        if (fileInput) fileInput.value = "";

        Swal.fire(
          'Cleared!',
          'Your form has been cleared.',
          'success'
        );
      }
    });
  };

  return (
    <div className="page">
      <h2>Add New Item</h2>

      <form className="add-item-form" onSubmit={handleSubmit}>
        <div className="form-row">
          <div className="form-column">
            <div className="form-group">
              <label htmlFor="brand">Brand *</label>
              <input
                type="text"
                id="brand"
                name="brand"
                value={formData.brand}
                onChange={handleInputChange}
                placeholder="Enter brand name"
                required
              />
            </div>
          </div>

          <div className="form-column">
            <div className="form-group">
              <label htmlFor="model">Model *</label>
              <input
                type="text"
                id="model"
                name="model"
                value={formData.model}
                onChange={handleInputChange}
                placeholder="Enter model name"
                required
              />
            </div>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="productDescription">Product Description</label>
          <textarea
            id="productDescription"
            name="productDescription"
            value={formData.productDescription}
            onChange={handleInputChange}
            placeholder="Enter product details and description"
          />
        </div>

        <div className="form-row">
          <div className="form-column">
            <div className="form-group">
              <label htmlFor="category">Category *</label>
              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                required
              >
                <option value="">Select Category</option>
                {categories.map((category, index) => (
                  <option key={index} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-column">
            <div className="form-group">
              <label htmlFor="price">Price (Rs) *</label>
              <input
                type="number"
                id="price"
                name="price"
                value={formData.price}
                onChange={handleInputChange}
                placeholder="0.00"
                min="0"
                step="0.01"
                required
              />
            </div>
          </div>

          <div className="form-column">
            <div className="form-group">
              <label htmlFor="quantity">Quantity *</label>
              <input
                type="number"
                id="quantity"
                name="quantity"
                value={formData.quantity}
                onChange={handleInputChange}
                placeholder="0"
                min="0"
                required
              />
            </div>
          </div>
        </div>

        <div className="form-group">
          <label>Product Images (Max 6)</label>
          <div className="image-upload-container">
            <input
              type="file"
              multiple
              accept="image/*"
              onChange={handleImageUpload}
              disabled={formData.images.length >= 6}
              
            />
            <div className="image-counter">
              {formData.images.length} / 6 images selected
            </div>

            {formData.images.length > 0 && (
              <div className="image-preview-container">
                {formData.images.map((image, index) => (
                  <div key={index} className="image-preview">
                    <img src={image.preview} alt={`Preview ${index + 1}`} />
                    <button
                      type="button"
                      className="remove-image"
                      onClick={() => removeImage(index)}
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="button-group">
          <button type="submit" className="btn btn-add">
            Add Item
          </button>
          <button
            type="button"
            className="btn btn-clear"
            onClick={handleClear}
          >
            Clear Form
          </button>
        </div>
      </form>
    </div>
  );
}