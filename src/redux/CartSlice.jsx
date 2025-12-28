import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  items: {}, // keyed by id: {id, name, price, image, qty}
  totalCount: 0,
  totalAmount: 0
}

function recalc(state){
  let c=0,a=0
  Object.values(state.items).forEach(i=>{ c += i.qty; a += i.qty * i.price })
  state.totalCount = c
  state.totalAmount = a
}

const cartSlice = createSlice({
  name:'cart',
  initialState,
  reducers:{
    addItem(state, action){
      const it = action.payload
      if(state.items[it.id]) return
      state.items[it.id] = {...it, qty:1}
      recalc(state)
    },
    removeItem(state, action){
      delete state.items[action.payload]
      recalc(state)
    },
    increaseQty(state, action){
      const id = action.payload
      if(state.items[id]) { state.items[id].qty += 1 }
      recalc(state)
    },
    decreaseQty(state, action){
      const id = action.payload
      if(state.items[id]){ state.items[id].qty = Math.max(1, state.items[id].qty-1) }
      recalc(state)
    },
    clearCart(state){ state.items = {}; recalc(state) }
  }
})

export const { addItem, removeItem, increaseQty, decreaseQty, clearCart } = cartSlice.actions
export default cartSlice.reducer
