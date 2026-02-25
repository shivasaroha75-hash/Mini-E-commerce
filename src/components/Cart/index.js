import React, { Component } from "react";
import { Link } from "react-router-dom";
import "./index.css";

class Cart extends Component {
  render() {
    const {
      cart,
      addToCart,
      decreaseQuantity,
      removeFromCart
    } = this.props;

    const totalPrice = cart.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    if (cart.length === 0) {
      return (
        <div className="empty-cart">
          <h2>Your Cart is Empty 🛒</h2>
          <Link to="/">
            <button className="shop-btn">Go Shopping</button>
          </Link>
        </div>
      );
    }

    return (
      <div className="cart-wrapper">
        <h2 className="cart-title">Shopping Cart</h2>

        {cart.map((item) => (
          <div key={item.id} className="cart-card">

            <img
              src={item.imageUrl}
              alt={item.title}
              className="cart-img"
            />

            <div className="cart-info">
              <h3>{item.title}</h3>
              <p className="cart-price">₹ {item.price}</p>

              <div className="qty-control">
                <button onClick={() => decreaseQuantity(item.id)}>-</button>
                <span>{item.quantity}</span>
                <button onClick={() => addToCart(item)}>+</button>
              </div>

              <button
                className="remove-btn"
                onClick={() => removeFromCart(item.id)}
              >
                Remove
              </button>
            </div>

            <div className="item-total">
              ₹ {(item.price * item.quantity).toFixed(2)}
            </div>

          </div>
        ))}

        <div className="cart-summary">
          <h3>Total: ₹ {totalPrice.toFixed(2)}</h3>
          <Link to="/checkout">
            <button className="checkout-btn">
              Proceed to Checkout
            </button>
          </Link>
        </div>
      </div>
    );
  }
}

export default Cart;