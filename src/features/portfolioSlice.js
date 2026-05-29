import { createSlice } from '@reduxjs/toolkit';

const loadPortfolio = () => {
  if (typeof window !== 'undefined' && window.localStorage) {
    const data = window.localStorage.getItem('crypto-portfolio');
    if (data) return JSON.parse(data);
  }
  return [];
};

const initialState = {
  items: loadPortfolio(), // [{ id: 'bitcoin', name: 'Bitcoin', symbol: 'btc', quantity: 2, buyPrice: 40000, image: 'url' }]
};

const portfolioSlice = createSlice({
  name: 'portfolio',
  initialState,
  reducers: {
    addAsset: (state, action) => {
      const existingAsset = state.items.find(item => item.id === action.payload.id);
      if (existingAsset) {
        // Update average buy price and total quantity
        const totalCost = (existingAsset.quantity * existingAsset.buyPrice) + (action.payload.quantity * action.payload.buyPrice);
        existingAsset.quantity += action.payload.quantity;
        existingAsset.buyPrice = totalCost / existingAsset.quantity;
      } else {
        state.items.push(action.payload);
      }
      window.localStorage.setItem('crypto-portfolio', JSON.stringify(state.items));
    },
    removeAsset: (state, action) => {
      state.items = state.items.filter(item => item.id !== action.payload);
      window.localStorage.setItem('crypto-portfolio', JSON.stringify(state.items));
    },
    updateAssetQuantity: (state, action) => {
      const { id, quantity } = action.payload;
      const asset = state.items.find(item => item.id === id);
      if (asset) {
        asset.quantity = quantity;
        if (asset.quantity <= 0) {
          state.items = state.items.filter(item => item.id !== id);
        }
      }
      window.localStorage.setItem('crypto-portfolio', JSON.stringify(state.items));
    }
  },
});

export const { addAsset, removeAsset, updateAssetQuantity } = portfolioSlice.actions;
export default portfolioSlice.reducer;
