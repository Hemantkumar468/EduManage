import { configureStore } from '@reduxjs/toolkit';
import studentReducer from './features/students/studentSlice';

// Middleware to save to local storage
const localStorageMiddleware = store => next => action => {
  const result = next(action);
  // Only save if action is related to students state mutation
  if (action.type?.startsWith('students/')) {
    localStorage.setItem('studentsState', JSON.stringify(store.getState().students.students));
  }
  return result;
};

export const store = configureStore({
  reducer: {
    students: studentReducer,
  },
  middleware: (getDefaultMiddleware) => 
    getDefaultMiddleware().concat(localStorageMiddleware),
});
