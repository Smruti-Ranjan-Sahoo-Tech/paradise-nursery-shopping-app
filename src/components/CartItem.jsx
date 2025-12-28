import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { increaseQty, decreaseQty, removeItem, clearCart } from '../redux/CartSlice'
import { Link } from 'react-router-dom'

export default function CartItem(){
  const items = useSelector(s => Object.values(s.cart.items))
  const total = useSelector(s => s.cart.totalAmount)
  const dispatch = useDispatch()

  return (
    <div className="container">
      <h2>Your Cart</h2>
      <div className="cart-list">
        {items.length === 0 ? (
          <div className="cart-empty">
            <p style={{fontSize: '16px', marginBottom: '20px'}}>Your cart is empty</p>
            <Link to="/plants">
              <span style={{display: 'inline-block', padding: '10px 24px', background: '#2d6a4f', color: 'white', borderRadius: '8px', textDecoration: 'none', fontWeight: '600', cursor: 'pointer'}}>Continue Shopping</span>
            </Link>
          </div>
        ) : (
          <>
            {items.map(it => (
              <div className="cart-row" key={it.id}>
                <img src={it.image} alt={it.name} />
                <div className="cart-item-details" style={{flex: 1}}>
                  <h4>{it.name}</h4>
                  <div>Unit Price: ${it.price.toFixed(2)}</div>
                  <div style={{fontWeight: 600, marginTop: '6px'}}>Total: ${(it.price * it.qty).toFixed(2)}</div>
                </div>
                <div className="qty-controls">
                  <button onClick={() => dispatch(decreaseQty(it.id))}>−</button>
                  <span>{it.qty}</span>
                  <button onClick={() => dispatch(increaseQty(it.id))}>+</button>
                </div>
                <div className="cart-item-actions">
                  <button onClick={() => dispatch(removeItem(it.id))}>Remove</button>
                </div>
              </div>
            ))}
            
            <div className="cart-summary">
              <div className="total">Total: ${total.toFixed(2)}</div>
              <div className="checkout-actions">
                <Link to="/plants" className="secondary-button">Continue Shopping</Link>
                <button className="checkout" onClick={() => alert('Coming Soon')}>Checkout</button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
