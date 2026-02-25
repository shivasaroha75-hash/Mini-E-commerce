import React, { Component } from "react";
import ProductCard from "../ProductCard";
import "./index.css";

const apiStatusConstants = {
  initial: "INITIAL",
  success: "SUCCESS",
  failure: "FAILURE",
  inProgress: "IN_PROGRESS",
};

class Home extends Component {

  state = {
    productsList: [],
    apiStatus: apiStatusConstants.initial,
  };

  componentDidMount() {
    this.getProducts();
  }

  getProducts = async () => {
    this.setState({ apiStatus: apiStatusConstants.inProgress });

    try {
      const response = await fetch("https://fakestoreapi.com/products");

      if (!response.ok) {
        throw new Error("API Failed");
      }

      const data = await response.json();

      const updatedData = data.map(product => ({
        id: product.id,
        title: product.title,
        brand: product.category,
        price: product.price,
        imageUrl: product.image,
        rating: product.rating?.rate,
      }));

      this.setState({
        productsList: updatedData,
        apiStatus: apiStatusConstants.success,
      });

    } catch (error) {
      console.log(error);
      this.setState({ apiStatus: apiStatusConstants.failure });
    }
  };

  renderProducts = () => {
    const { productsList } = this.state;
    const { cart = [] } = this.props;   // ✅ only added line

    return (
      <div className="products-grid">
        {productsList.map(product => {
          const isInCart = cart.some(item => item.id === product.id);  // ✅ only added logic

          return (
            <ProductCard
              key={product.id}
              product={product}
              addToCart={this.props.addToCart}
              isInCart={isInCart}   // ✅ only added prop
            />
          );
        })}
      </div>
    );
  };

  render() {
    const { apiStatus } = this.state;

    switch (apiStatus) {
      case apiStatusConstants.inProgress:
        return <h2 className="loading">Loading...</h2>;

      case apiStatusConstants.success:
        return (
          <div className="home">
            <h2>Products</h2>
            {this.renderProducts()}
          </div>
        );

      case apiStatusConstants.failure:
        return <h2 className="error">Failed to load products</h2>;

      default:
        return null;
    }
  }
}

export default Home;