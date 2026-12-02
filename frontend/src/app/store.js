 import {configureStore} from '@reduxjs/toolkit';
 import hotelsReducer from '../features/hotels/hotelSlice';

const store = configureStore({
    reducer:{hotels:hotelsReducer}
});
export default store;