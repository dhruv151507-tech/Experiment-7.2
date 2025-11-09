import { configureStore } from '@reduxjs/toolkit'
import cartReducer from './features/cart/cartSlice.js'

// Simple persistence to localStorage
const PERSIST_KEY = 'redux_cart_state_v1'

function loadState() {
  try {
    const s = localStorage.getItem(PERSIST_KEY)
    return s ? JSON.parse(s) : undefined
  } catch {
    return undefined
  }
}

const store = configureStore({
  reducer: {
    cart: cartReducer
  },
  preloadedState: loadState()
})

store.subscribe(() => {
  const state = store.getState()
  const toPersist = { cart: state.cart }
  try {
    localStorage.setItem(PERSIST_KEY, JSON.stringify(toPersist))
  } catch {}
})

export { store }
