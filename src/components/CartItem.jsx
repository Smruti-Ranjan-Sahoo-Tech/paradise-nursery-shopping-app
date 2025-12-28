import React from 'react'
import PropTypes from 'prop-types'
import { useSelector, useDispatch } from 'react-redux'
import { increaseQty, decreaseQty, removeItem, clearCart } from '../redux/CartSlice'
import { Link } from 'react-router-dom'

export default function CartItem(){
  const items = useSelector(s => Object.values(s.cart.items))
  const total = useSelector(s => s.cart.totalAmount)
  const dispatch = useDispatch()

  const formatCurrency = (n) => Number(n).toFixed(2)
  const itemTotal = (it) => it.price * it.qty

  return (
    <div className="container">
      <h2>Your Cart</h2>
      <div className="cart-list">
        {items.length === 0 ? (
          <div className="cart-empty">
            <p className="cart-empty-message">Your cart is empty</p>
            <Link to="/plants" className="secondary-button">Continue Shopping</Link>
          </div>
        ) : (
          <>
            {items.map(it => (
              <div className="cart-row" key={it.id}>
                <img src={it.image} alt={it.name} />
                <div className="cart-item-details">
                  <h4>{it.name}</h4>
                  <div>Unit Price: ${it.price.toFixed(2)}</div>
                  <div className="item-total">Total: ${formatCurrency(itemTotal(it))}</div>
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
              <div className="total">Total: ${formatCurrency(total)}</div>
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
