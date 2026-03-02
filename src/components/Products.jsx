import React, { Component } from 'react';
import ProductsList from './ProductsList';
 
class Products extends Component {
  constructor(props) {
    super(props);
    this.state = {
      products: []
    };
  }
 
  componentDidMount() {
    fetch('http://localhost:3000/products')
      .then(response => response.json())
      .then(data => {
        this.setState({ products: data });
      });
  }
 
  render() {
    return (
      <div>
        <h2>Products List</h2>
        <ProductsList products={this.state.products} />
      </div>
    );
  }
}
 
export default Products;
 
