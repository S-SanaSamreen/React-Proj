import { configureStore, createSlice } from "@reduxjs/toolkit";

const productSlice = createSlice({
  name: "products",
  initialState: {
    //  veg: [
    //   { id: 1, name: "paneer tikka", price: 100, image: "paneertikka.png" },
    //   { id: 2, name: "aloo tikki", price: 200, image: "alootikki.png" },
    //   { id: 3, name: "mushroom tikka", price: 300, image: "mushroomtikka.png" }
    // ],
    // nonveg: [
    //   { id: 1, name: "chicken tikka", price: 100, image: "chickentikka.png" },
    //   { id: 2, name: "mutton seekh", price: 200, image: "muttonseekh.png" },
    //   { id: 3, name: "fish fingers", price: 300, image: "fishfingers.png" }
    //  ]
  },
  reducers: {}
});

const cartSlice = createSlice({
  name: "cart",

  initialState: [],

  reducers: {
    addToCart: (state, action) => {
      const status=state.find(item=>item.name===action.payload.name);
      if(status){
        status.quantity+=1;
      }
      else{
        state.push({...action.payload, quantity: 1});
      }
    },
  
    increment: (state, action) => {
      const item = state.find(
        product => product.name === action.payload.name
      );

      if (item) {
        item.quantity += 1;
      }
    },

    decrement: (state, action) => {
      const item = state.find(
        product => product.name === action.payload.name
      );

      if (item) {
        item.quantity -= 1;
      }
      if(item.quantity === 0){
        return state.filter(
          product => product.name !== action.payload.name
        );
      }
    },

    removeFromCart: (state, action) => {
      return state.filter(
        item => item.name !== action.payload.name
      );
    },

    clearCart: () => {
      return [];
    }
  }
});

export const { addToCart, increment, decrement, removeFromCart, clearCart } = cartSlice.actions;

const store = configureStore({
  reducer: {
    products: productSlice.reducer,
    cart: cartSlice.reducer
  }
});

export default store;
