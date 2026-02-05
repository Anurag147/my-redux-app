//setup a new rtk store with typescript
import { configureStore } from '@reduxjs/toolkit';
import { UsersSlice } from './usersSlice';
import { useDispatch, useSelector } from 'react-redux';
// Import your reducers here


// Configure the Redux store
export const store = configureStore({
  reducer: {
    users:UsersSlice.reducer,
  },
});

// Define RootState and AppDispatch types for use throughout the app
export const useAppDispatch = useDispatch.withTypes<typeof store.dispatch>()
export const useAppSelector = useSelector.withTypes<ReturnType<typeof store.getState>>()