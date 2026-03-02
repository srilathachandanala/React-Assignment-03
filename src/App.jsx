import React, { Component } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
 
import About from './components/About';
import Products from './components/Products';
 
class App extends Component {
  render() {
    return (
      <BrowserRouter>
        <div style={{ textAlign: 'center' }}>
          <nav style={{ margin: '20px' }}>
            <Link to="/" style={{ marginRight: '20px' }}>About</Link>
            <Link to="/products">Products</Link>
          </nav>
 
          <Routes>
            <Route path="/" element={<About />} />
            <Route path="/products" element={<Products />} />
          </Routes>
        </div>
      </BrowserRouter>
    );
  }
}
 
export default App;
 