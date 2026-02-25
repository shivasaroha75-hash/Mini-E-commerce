import React, { Component } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import Cart from "./components/Cart";
import Checkout from "./components/Checkout";
import Navbar from "./components/Navbar";

class App extends Component {
  state = {
    cart: []
  };

  // ✅ Add To Cart (unchanged)
  addToCart = (product) => {
    this.setState((prevState) => {
      const existingItem = prevState.cart.find(
        (item) => item.id === product.id
      );

      if (existingItem) {
        return {
          cart: prevState.cart.map((item) =>
            item.id === product.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          )
        };
      } else {
        return {
          cart: [...prevState.cart, { ...product, quantity: 1 }]
        };
      }
    });
  };

  // ✅ Decrease Quantity (NEW)
  decreaseQuantity = (id) => {
  this.setState((prevState) => ({
    cart: prevState.cart
      .map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
      .filter((item) => item.quantity > 0)
  }));
};
  // ✅ Remove Item (unchanged)
  removeFromCart = (id) => {
    this.setState((prevState) => ({
      cart: prevState.cart.filter((item) => item.id !== id)
    }));
  };

  render() {
    return (
      <Router>
        <Navbar cart={this.state.cart} />

        <Routes>
          <Route
            path="/"
            element={
              <Home
                addToCart={this.addToCart}
                cart={this.state.cart}
              />
            }
          />

          <Route
            path="/cart"
            element={
              <Cart
  cart={this.state.cart}
  addToCart={this.addToCart}
  decreaseQuantity={this.decreaseQuantity}
  removeFromCart={this.removeFromCart}
/>
            }
          />

          <Route
            path="/checkout"
            element={
              <Checkout
                cart={this.state.cart}
              />
            }
          />
        </Routes>
      </Router>
    );
  }
}

export default App;