import HotelCard from "../components/HotelCard";
import {useDispatch,useSelector} from 'react-redux';
import { getHotels,setMaxPrice,setMinPrice,setPage,setLimit } from "../features/hotels/hotelSlice";    
import {useEffect} from 'react';





function HotelListingPage() {
    const Dispatch = useDispatch();
    const selectedState = useSelector((state)=>state.hotels);
    const minPrice = useSelector((state)=>state.hotels.minPrice);
    const maxPrice = useSelector((state)=>state.hotels.maxPrice); 
    const hotels = selectedState.hotels;
    const loading = selectedState.loading;
    const error = selectedState.error;
    const searchTerm = selectedState.searchTerm;
    const page = selectedState.page;
    const limit = selectedState.limit;
    // const count = selectedState.count;

    useEffect(()=>{Dispatch(getHotels({
        searchTerm:searchTerm,
        minval:minPrice,
        maxval:maxPrice,
        page:page,
        limit:limit}));},
        [Dispatch]);

    return(
        <main>
            <input type="range" min={0} max={10000} value={minPrice} onChange={(e)=>Dispatch(setMinPrice(Number(e.target.value)))}/> 
            <p>Min Price: {minPrice}</p>
            <input type="range" min={0} max={10000} value={maxPrice} onChange={(e)=>Dispatch(setMaxPrice(Number(e.target.value)))}/> 
            <p>Max Price: {maxPrice}</p>
            <button onClick={()=>Dispatch(getHotels({searchTerm:searchTerm,minval:minPrice,maxval:maxPrice,page:page,limit:limit}))}>Apply Filters</button>
            
            <h1>Hotel Listings</h1>
            {loading && <p>Loading...</p>}
            {error && <p>Error: {error}</p>}
            {!loading && !error &&(
            <div className = 'hotel-list'>
                {hotels.map((hotel)=>(<HotelCard key={hotel.id} hotel={hotel}/>))}
            </div>)}
            <Pagination page={page} limit={limit} count={selectedState.count}/>
        </main>
    )
}

export default HotelListingPage;