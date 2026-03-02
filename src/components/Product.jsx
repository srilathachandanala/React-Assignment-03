import React, { Component } from 'react';
 
class Product extends Component {
  render() {
    const { id, productName, quantity, price } = this.props.product;
 
    return (
      <tr>
        <td>{id}</td>
        <td>{productName}</td>
        <td>{quantity}</td>
        <td>{price}</td>
      </tr>
    );
  }
}
 
export default Product;