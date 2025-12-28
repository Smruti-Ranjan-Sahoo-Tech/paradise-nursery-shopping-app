import React from 'react'
import { Routes, Route, Link, useNavigate } from 'react-router-dom'
import ProductList from './components/ProductList'
import CartItem from './components/CartItem'
import AboutUs from './components/AboutUs'
import { useSelector } from 'react-redux'

function Navbar() {
  const count = useSelector((s) => s.cart.totalCount)
  return (
    <nav className="navbar">
      <div className="nav-left">
        <Link to="/">Home</Link>
        <Link to="/plants">Plants</Link>
        <Link to="/about">About</Link>
      </div>
      <div className="nav-right">
        <Link to="/cart" className="cart-link">Cart ({count})</Link>
      </div>
    </nav>
  )
}

export default function App() {
  const navigate = useNavigate()
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={
          <header className="landing">
            <div className="landing-content">
              <h1>Paradise Nursery</h1>
              <p>Discover nature's finest plants. Hand-picked for quality and beauty. Transform your space into a green sanctuary.</p>
              <button onClick={() => navigate('/plants')}>Explore Plants</button>
            </div>
          </header>
        } />
        <Route path="/plants" element={<ProductList />} />
        <Route path="/cart" element={<CartItem />} />
        <Route path="/about" element={<AboutUs />} />
      </Routes>
    </div>
  )
}
