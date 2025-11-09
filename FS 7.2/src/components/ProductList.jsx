import React from 'react'
import { useDispatch } from 'react-redux'
import { addItem } from '../features/cart/cartSlice.js'

const PRODUCTS = [
  { id: 'p1', name: 'T-shirt', price: 499 },
  { id: 'p2', name: 'Jeans', price: 1299 },
  { id: 'p3', name: 'Sneakers', price: 2999 },
  { id: 'p4', name: 'Cap', price: 299 },
  { id: 'p5', name: 'Backpack', price: 1499 }
]

export default function ProductList() {
  const dispatch = useDispatch()

  return (
    <div style={{border:'1px solid #ddd', borderRadius:12, padding:16}}>
      <h2>Products</h2>
      <ul style={{listStyle:'none', padding:0, margin:0}}>
        {PRODUCTS.map(p => (
          <li key={p.id} style={{display:'flex', justifyContent:'space-between', alignItems:'center', padding:'8px 0', borderBottom:'1px solid #eee'}}>
            <div>
              <div style={{fontWeight:600}}>{p.name}</div>
              <div>₹{p.price.toFixed(2)}</div>
            </div>
            <button onClick={() => dispatch(addItem(p))} style={{padding:'8px 12px', borderRadius:8, border:'1px solid #ccc', cursor:'pointer'}}>
              Add to cart
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
