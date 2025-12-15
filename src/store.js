import { configureStore, createSlice } from '@reduxjs/toolkit';
import storage from 'redux-persist/lib/storage';
import { persistReducer, persistStore } from 'redux-persist';
import { combineReducers } from 'redux';

const userSlice = createSlice({
  name: 'user',
  initialState: {
    name: '',
    email: '',
    role: '',
    token: '',
    isLoggedIn: false,
  },
  reducers: {
    setUser: (state, action) => ({ ...state, ...action.payload, isLoggedIn: true }),
    clearUser: () => ({
      name: '',
      email: '',
      role: '',
      token: '',
      isLoggedIn: false,
    }),
  },
});

export const { setUser, clearUser } = userSlice.actions;

const persistConfig = {
  key: 'root',
  storage, 
  whitelist : ["user"]
};

const rootReducer = combineReducers({
  user: userSlice.reducer,
}); 

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [
          'persist/PERSIST',
          'persist/REHYDRATE',
          'persist/REGISTER',
          'persist/FLUSH',
          'persist/PAUSE',
          'persist/PURGE',
          'persist/RESUME',
        ],
      },
    }),
});

export const persistor = persistStore(store);
