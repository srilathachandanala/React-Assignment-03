import React, { Component } from 'react';
import Product from './Product';
 
class ProductsList extends Component {
  render() {
    return (
      <table
        border="2"
        align="center"
        cellPadding="10"
        style={{
          borderCollapse: 'separate',
          borderSpacing: '2px',
          marginTop: '20px'
        }}
      >
        <thead>
          <tr>
            <th>ID</th>
            <th>Product Name</th>
            <th>Quantity</th>
            <th>Price</th>
          </tr>
        </thead>
 
        <tbody>
          {this.props.products.map(product => (
            <Product key={product.id} product={product} />
          ))}
        </tbody>
      </table>
    );
  }
}
 
export default ProductsList;
 