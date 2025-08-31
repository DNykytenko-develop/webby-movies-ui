import { configureStore } from '@reduxjs/toolkit';
import authReducer from './auth/authSlice.ts';
import { authApi } from './auth/index.ts';
import { moviesApi, moviesReducer } from './movies/index.ts';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    movies: moviesReducer,
    [authApi.reducerPath]: authApi.reducer,
    [moviesApi.reducerPath]: moviesApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware()
      .concat(authApi.middleware)
      .concat(moviesApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;