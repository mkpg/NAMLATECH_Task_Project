    import {createSlice,createAsyncThunk} from '@reduxjs/toolkit';
    import {fetchHotels} from './hotelAPI';

    export const getHotels = createAsyncThunk('hotels/getHotels', async ({searchTerm='',minval=0,maxval=10000,page=1,limit=8}={})=>{
        return await fetchHotels(searchTerm,minval,maxval,page,limit);
    });


    const hotelSlice = createSlice({
        name:'hotel',
        initialState:{
            hotels: [],
            loading:false,
            error: null,
            searchTerm: '',
            minPrice: 0,
            maxPrice: 10000,
            page: 1,
            limit: 8,  
            count: 0
        },

        reducers:{
            setHotels:(state, action)=>{state.hotels = action.payload.hotels},
            setLoading: (state,action)=>{state.loading = action.payload},
            setError: (state,action)=>{state.error = action.payload},
            setSearchTerm: (state, action)=>{state.searchTerm = action.payload},
            setMinPrice: (state, action)=>{state.minPrice = action.payload},
            setMaxPrice: (state, action)=>{state.maxPrice = action.payload},
            setPage: (state, action)=>{state.page = action.payload},
            setLimit: (state, action)=>{state.limit = action.payload},
            setCount: (state, action)=>{state.count = action.payload.count}
        },

        extraReducers: (builder)=>{
        builder .addCase(getHotels.pending, (state)=>{
            state.loading = true;
            state.error = null;
        })
        .addCase(getHotels.fulfilled, (state, action)=>{
            state.loading = false;
            state.hotels = action.payload.hotels;
            state.count = action.payload.count;

        })
        .addCase(getHotels.rejected,(state, action)=>{
            state.loading = false;
            state.error = action.error.message;
        });
    }
    });

    export const {setHotels, setLoading, setError} = hotelSlice.actions;
    export const{setSearchTerm, setMinPrice, setMaxPrice,setPage, setLimit,setCount} = hotelSlice.actions;
    export default hotelSlice.reducer;