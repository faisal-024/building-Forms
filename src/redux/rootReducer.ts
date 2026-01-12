import { combineReducers } from 'redux';
import userReducer from './slices/userSlice.js';

const rootReducer = combineReducers({
  user: userReducer,
});

export default rootReducer;
