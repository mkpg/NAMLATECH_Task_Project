
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import {
    fetchHotels,
    addHotel as addHotelAPI,
    updateHotel as updateHotelAPI,
    deleteHotel as deleteHotelAPI
} from './hotelAPI';

export const getHotels = createAsyncThunk(
    'hotels/getHotels',
    async ({ searchTerm = '', minval = 0, maxval = 10000, page = 1, limit = 8 } = {}) => {
        return await fetchHotels(searchTerm, minval, maxval, page, limit);
    }
);

export const addHotel = createAsyncThunk(
    'hotels/addHotel',
    async ({ title, description, latitude, longitude, price, image }) => {
        const formData = new FormData();
        formData.append('title', title);
        formData.append('description', description);
        formData.append('latitude', latitude);
        formData.append('longitude', longitude);
        formData.append('price', price);
        formData.append('image', image);

        return await addHotelAPI(formData);
    }
);

export const updateHotel = createAsyncThunk(
    'hotels/updateHotel',
    async ({ id, title, description, latitude, longitude, price, image }) => {
        const formData = new FormData();
        formData.append('title', title);
        formData.append('description', description);
        formData.append('latitude', latitude);
        formData.append('longitude', longitude);
        formData.append('price', price);

        if (image) {
            formData.append('image', image);
        }

        return await updateHotelAPI(id, formData);
    }
);

export const removeHotel = createAsyncThunk(
    'hotels/deleteHotel',
    async (id) => {
        return await deleteHotelAPI(id);
    }
);

const hotelSlice = createSlice({
    name: 'hotel',

    initialState: {
        hotels: [],
        loading: false,
        error: null,
        searchTerm: '',
        minPrice: 0,
        maxPrice: 10000,
        page: 1,
        limit: 8,
        count: 0
    },

    reducers: {
        setHotels: (state, action) => { state.hotels = action.payload.hotels },
        setLoading: (state, action) => { state.loading = action.payload },
        setError: (state, action) => { state.error = action.payload },
        setSearchTerm: (state, action) => { state.searchTerm = action.payload },
        setMinPrice: (state, action) => { state.minPrice = action.payload },
        setMaxPrice: (state, action) => { state.maxPrice = action.payload },
        setPage: (state, action) => { state.page = action.payload },
        setLimit: (state, action) => { state.limit = action.payload },
        setCount: (state, action) => { state.count = action.payload.count }
    },

    extraReducers: (builder) => {
        builder
            .addCase(getHotels.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(getHotels.fulfilled, (state, action) => {
                state.loading = false;
                state.hotels = action.payload.hotels;
                state.count = Number(action.payload.count);
            })
            .addCase(getHotels.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            })
            .addCase(addHotel.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(addHotel.fulfilled, (state) => {
                state.loading = false;
            })
            .addCase(addHotel.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            })
            .addCase(updateHotel.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(updateHotel.fulfilled, (state) => {
                state.loading = false;
            })
            .addCase(updateHotel.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            })
            .addCase(removeHotel.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(removeHotel.fulfilled, (state) => {
                state.loading = false;
            })
            .addCase(removeHotel.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            });
    }
});

export const {
    setHotels, setLoading, setError,
    setSearchTerm, setMinPrice, setMaxPrice,
    setPage, setLimit, setCount
} = hotelSlice.actions;

export default hotelSlice.reducer;
