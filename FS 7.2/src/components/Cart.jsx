import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { selectCartItems, incrementQty, decrementQty, removeItem, setQty, clearCart } from '../features/cart/cartSlice.js'

export default function Cart() {
  const items = useSelector(selectCartItems)
  const dispatch = useDispatch()

  return (
    <div style={{border:'1px solid #ddd', borderRadius:12, padding:16}}>
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
        <h2>Cart</h2>
        <button onClick={() => dispatch(clearCart())} style={{padding:'6px 10px', borderRadius:8, border:'1px solid #ccc', cursor:'pointer'}}>
          Clear
        </button>
      </div>
      {items.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <table style={{width:'100%', borderCollapse:'collapse'}}>
          <thead>
            <tr>
              <th style={{textAlign:'left', borderBottom:'1px solid #eee', paddingBottom:8}}>Item</th>
              <th style={{textAlign:'right', borderBottom:'1px solid #eee', paddingBottom:8}}>Price</th>
              <th style={{textAlign:'center', borderBottom:'1px solid #eee', paddingBottom:8}}>Qty</th>
              <th style={{textAlign:'right', borderBottom:'1px solid #eee', paddingBottom:8}}>Subtotal</th>
              <th style={{borderBottom:'1px solid #eee'}}></th>
            </tr>
          </thead>
          <tbody>
            {items.map(i => (
              <tr key={i.id}>
                <td style={{padding:'8px 0'}}>{i.name}</td>
                <td style={{textAlign:'right'}}>₹{i.price.toFixed(2)}</td>
                <td style={{textAlign:'center'}}>
                  <button onClick={() => dispatch(decrementQty(i.id))} style={{marginRight:6}}>−</button>
                  <input
                    value={i.qty}
                    onChange={(e) => dispatch(setQty({ id: i.id, qty: e.target.value }))}
                    style={{width:48, textAlign:'center'}}
                  />
                  <button onClick={() => dispatch(incrementQty(i.id))} style={{marginLeft:6}}>+</button>
                </td>
                <td style={{textAlign:'right'}}>₹{(i.qty * i.price).toFixed(2)}</td>
                <td style={{textAlign:'right'}}>
                  <button onClick={() => dispatch(removeItem(i.id))}>Remove</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}
