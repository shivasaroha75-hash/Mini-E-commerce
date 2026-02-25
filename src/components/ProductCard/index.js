import React, { Component } from "react";
import "./index.css";

class ProductCard extends Component {

  handleAddToCart = () => {
    const { product, addToCart } = this.props;
    addToCart(product);
  };

  render() {
    const { product, isInCart } = this.props;   // ✅ added isInCart
    const { title, brand, price, imageUrl, rating } = product;

    return (
      <div className="product-card">
        <img
          src={imageUrl}
          alt={title}
          className="product-image"
        />

        <div className="product-info">
          <h3 className="product-title">{title}</h3>
          <p className="product-brand">{brand}</p>

          <div className="product-bottom">
            <span className="product-price">₹ {price}</span>
            <span className="product-rating">⭐ {rating}</span>
          </div>

          {isInCart ? (   // ✅ only added condition
            <button
              className="add-btn"
              disabled
            >
              ✅ Added
            </button>
          ) : (
            <button
              className="add-btn"
              onClick={this.handleAddToCart}
            >
              Add To Cart
            </button>
          )}

        </div>
      </div>
    );
  }
}

export default ProductCard;