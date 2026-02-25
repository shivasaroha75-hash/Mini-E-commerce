import React, { Component } from "react";
import "./index.css";

class Checkout extends Component {

  handlePayment = () => {
    const cart = this.props.cart || [];

    const totalPrice = cart.reduce(
      (sum, item) => sum + item.price * (item.quantity || 1),
      0
    );

    alert("Payment Successful! Amount Paid: ₹" + totalPrice.toFixed(2));
  };

  render() {
    const cart = this.props.cart || [];

    const totalPrice = cart.reduce(
      (sum, item) => sum + item.price * (item.quantity || 1),
      0
    );

    return (
      <div style={{ textAlign: "center", marginTop: "40px" }}>
        <h2>Total: ₹{totalPrice.toFixed(2)}</h2>

        <button
          onClick={this.handlePayment}
          style={{
            padding: "10px 20px",
            backgroundColor: "#00bcd4",
            border: "none",
            borderRadius: "6px",
            color: "#fff",
            cursor: "pointer"
          }}
        >
          Pay Now
        </button>
      </div>
    );
  }
}

export default Checkout;