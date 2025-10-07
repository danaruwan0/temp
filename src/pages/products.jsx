import React, { useState, useEffect } from 'react';
import Swal from 'sweetalert2';
import "../pages_css/products.css";

// Mock data - in real app, this would come from an API
const initialProducts = [
  {
    id: 1,
    item_id: "MB001",
    brand: "Samsung",
    model: "Galaxy S24",
    productDescription: "Latest flagship smartphone with advanced camera",
    category: "Mobile",
    price: 89999,
    qty: 15,
    image: "../assets/samsung_galaxy_s24.jpg"
  },
  {
    id: 2,
    item_id: "MB002",
    brand: "Apple",
    model: "iPhone 15",
    productDescription: "Premium smartphone with A16 Bionic chip",
    category: "Mobile",
    price: 79999,
    qty: 8,
    image: "https://via.placeholder.com/60"
  },
  {
    id: 3,
    item_id: "LAP001",
    brand: "Dell",
    model: "XPS 13",
    productDescription: "Ultra-thin laptop for professionals",
    category: "Laptop",
    price: 129999,
    qty: 5,
    image: "https://via.placeholder.com/60"
  },
  {
    id: 4,
    item_id: "ACC001",
    brand: "Sony",
    model: "WH-1000XM4",
    productDescription: "Noise cancelling wireless headphones",
    category: "Mobile Accessories",
    price: 24999,
    qty: 20,
    image: "https://https://share.google/images/2BZVi0Vi4MHr7ueq7.placeholder.com/60"
  }
];

export default function Products() {
  const [products, setProducts] = useState(initialProducts);
  const [filteredProducts, setFilteredProducts] = useState(initialProducts);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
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
    "All",
    "Mobile",
    "Mobile Accessories",
    "Laptop",
    "Computer",
    "Computer Accessories",
    "Others"
  ];

  // Filter products based on search term and category
  useEffect(() => {
    let filtered = products;
    
    if (searchTerm) {
      filtered = filtered.filter(product =>
        product.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.model.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.productDescription.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.category.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(product => product.category === selectedCategory);
    }
    
    setFilteredProducts(filtered);
  }, [searchTerm, selectedCategory, products]);

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleCategoryFilter = (e) => {
    setSelectedCategory(e.target.value);
  };

  const handleDelete = (id) => {
    Swal.fire({
      title: 'Are you sure?',
      text: "You won't be able to revert this!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Yes, delete it!'
    }).then((result) => {
      if (result.isConfirmed) {
        const updatedProducts = products.filter(product => product.id !== id);
        setProducts(updatedProducts);
        Swal.fire(
          'Deleted!',
          'Product has been deleted.',
          'success'
        );
      }
    });
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setFormData({
      brand: product.brand,
      model: product.model,
      productDescription: product.productDescription,
      price: product.price.toString(),
      category: product.category,
      quantity: product.qty.toString(),
      images: []
    });
    setShowAddForm(true);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);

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

    if (!formData.brand || !formData.model || !formData.price || !formData.category || !formData.quantity) {
      Swal.fire({
        icon: 'error',
        title: 'Missing Information',
        text: 'Please fill in all required fields.'
      });
      return;
    }

    const productData = {
      ...formData,
      price: parseFloat(formData.price),
      qty: parseInt(formData.quantity),
      item_id: editingProduct ? editingProduct.item_id : `ITEM${Date.now()}`
    };

    if (editingProduct) {
      // Update existing product
      const updatedProducts = products.map(product =>
        product.id === editingProduct.id
          ? { ...editingProduct, ...productData, id: editingProduct.id }
          : product
      );
      setProducts(updatedProducts);
      Swal.fire({
        icon: 'success',
        title: 'Product Updated!',
        text: 'Product has been successfully updated.',
        confirmButtonText: 'OK'
      });
    } else {
      // Add new product
      const newProduct = {
        ...productData,
        id: products.length + 1,
        image: formData.images.length > 0 ? formData.images[0].preview : "https://via.placeholder.com/60"
      };
      setProducts([...products, newProduct]);
      Swal.fire({
        icon: 'success',
        title: 'Product Added!',
        text: 'New product has been successfully added.',
        confirmButtonText: 'OK'
      });
    }

    handleClearForm();
    setShowAddForm(false);
    setEditingProduct(null);
  };

  const handleClearForm = () => {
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
    const fileInput = document.querySelector('input[type="file"]');
    if (fileInput) fileInput.value = "";
  };

  const handleCancel = () => {
    handleClearForm();
    setShowAddForm(false);
    setEditingProduct(null);
  };

  return (
    <div className="products-page">
      {!showAddForm ? (
        <>
          <div className="page-header">
            <h2>Products Management</h2>
            <button 
              className="btn btn-primary"
              onClick={() => setShowAddForm(true)}
            >
              Add New Product
            </button>
          </div>

          <div className="filters-section">
            <div className="search-bar">
              <input
                type="text"
                placeholder="Search products by brand, model, description..."
                value={searchTerm}
                onChange={handleSearch}
                className="search-input"
              />
            </div>
            
            <div className="filter-group">
              <select 
                value={selectedCategory} 
                onChange={handleCategoryFilter}
                className="category-filter"
              >
                {categories.map(category => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="products-table-container">
            <table className="products-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Item ID</th>
                  <th>Image</th>
                  <th>Brand</th>
                  <th>Model</th>
                  <th>Description</th>
                  <th>Category</th>
                  <th>Price (Rs)</th>
                  <th>Qty</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredProducts.map((product, index) => (
                  <tr key={product.id}>
                    <td>{index + 1}</td>
                    <td>{product.item_id}</td>
                    <td>
                      <img 
                        src={product.image} 
                        alt={`${product.brand} ${product.model}`}
                        className="product-image"
                      />
                    </td>
                    <td>{product.brand}</td>
                    <td>{product.model}</td>
                    <td className="description-cell">{product.productDescription}</td>
                    <td>{product.category}</td>
                    <td>Rs. {product.price.toLocaleString()}</td>
                    <td>{product.qty}</td>
                    <td className="actions-cell">
                      <button 
                        className="btn btn-edit"
                        onClick={() => handleEdit(product)}
                      >
                        Edit
                      </button>
                      <button 
                        className="btn btn-delete"
                        onClick={() => handleDelete(product.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            
            {filteredProducts.length === 0 && (
              <div className="no-products">
                <p>No products found matching your criteria.</p>
              </div>
            )}
          </div>
        </>
      ) : (
        <div className="add-product-form">
          <h2>{editingProduct ? 'Edit Product' : 'Add New Product'}</h2>
          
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
                    {categories.filter(cat => cat !== 'All').map((category, index) => (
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
                {editingProduct ? 'Update Product' : 'Add Product'}
              </button>
              <button
                type="button"
                className="btn btn-clear"
                onClick={handleClearForm}
              >
                Clear Form
              </button>
              <button
                type="button"
                className="btn btn-cancel"
                onClick={handleCancel}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}