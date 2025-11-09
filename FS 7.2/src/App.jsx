import React from 'react'
import ProductList from './components/ProductList.jsx'
import Cart from './components/Cart.jsx'
import { useSelector } from 'react-redux'
import { selectCartCount, selectCartTotal } from './features/cart/cartSlice.js'

export default function App() {
  const count = useSelector(selectCartCount)
  const total = useSelector(selectCartTotal)

  return (
    <div style={{fontFamily: 'system-ui, sans-serif', padding: 24, maxWidth: 960, margin: '0 auto'}}>
      <header style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
        <h1>🛒 Redux Cart</h1>
        <div>
          <strong>Items:</strong> {count} &nbsp; | &nbsp; <strong>Total:</strong> ₹{total.toFixed(2)}
        </div>
      </header>
      <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap: 24, marginTop: 24}}>
        <ProductList />
        <Cart />
      </div>
    </div>
  )
}
