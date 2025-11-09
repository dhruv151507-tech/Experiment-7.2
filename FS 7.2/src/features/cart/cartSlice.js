import { createSlice, createSelector } from '@reduxjs/toolkit'

/**
 * Cart item: { id, name, price, qty }
 */
const initialState = {
  items: [] // array of cart items
}

const findIndexById = (items, id) => items.findIndex(i => i.id === id)

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem: (state, action) => {
      const { id, name, price } = action.payload
      const idx = findIndexById(state.items, id)
      if (idx >= 0) {
        state.items[idx].qty += 1
      } else {
        state.items.push({ id, name, price, qty: 1 })
      }
    },
    removeItem: (state, action) => {
      const id = action.payload
      state.items = state.items.filter(i => i.id !== id)
    },
    incrementQty: (state, action) => {
      const id = action.payload
      const idx = findIndexById(state.items, id)
      if (idx >= 0) state.items[idx].qty += 1
    },
    decrementQty: (state, action) => {
      const id = action.payload
      const idx = findIndexById(state.items, id)
      if (idx >= 0) {
        state.items[idx].qty -= 1
        if (state.items[idx].qty <= 0) {
          state.items.splice(idx, 1)
        }
      }
    },
    setQty: (state, action) => {
      const { id, qty } = action.payload
      const idx = findIndexById(state.items, id)
      if (idx >= 0) {
        const n = Math.max(0, Number(qty) || 0)
        if (n === 0) state.items.splice(idx, 1)
        else state.items[idx].qty = n
      }
    },
    clearCart: (state) => {
      state.items = []
    }
  }
})

export const { addItem, removeItem, incrementQty, decrementQty, setQty, clearCart } = cartSlice.actions
export default cartSlice.reducer

// Selectors
export const selectCartItems = state => state.cart.items
export const selectCartCount = createSelector([selectCartItems], items =>
  items.reduce((sum, i) => sum + i.qty, 0)
)
export const selectCartTotal = createSelector([selectCartItems], items =>
  items.reduce((sum, i) => sum + i.qty * i.price, 0)
)
