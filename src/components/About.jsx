import React, { Component } from 'react';
// import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
// import About from './components/About';
// import Products from './components/Products';
 
class About extends Component {
  render() {
    return (
    //   <BrowserRouter>
    //     <div style={{ textAlign: 'center' }}>
    //       <nav style={{ margin: '20px' }}>
    //         <Link to="/" style={{ marginRight: '20px' }}>About</Link>
    //         <Link to="/products">Products</Link>
    //       </nav>
 
    //       <Routes>
    //         <Route path="/" element={<About />} />
    //         <Route path="/products" element={<Products />} />
    //       </Routes>
    //     </div>
    //   </BrowserRouter>
    <div>
        <h2>About: This page provides information about the products application</h2>
    </div>
    );
  }
}
 
export default About;
 