import { configureStore } from '@reduxjs/toolkit';
import themeReducer from './features/themeSlice';
import portfolioReducer from './features/portfolioSlice';

export const store = configureStore({
  reducer: {
    theme: themeReducer,
    portfolio: portfolioReducer,
  },
});
