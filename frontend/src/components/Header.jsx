import { useDispatch,useSelector } from 'react-redux';
import {setSearchTerm} from '../features/hotels/hotelSlice';
import { getHotels,setLimit,setPage } from '../features/hotels/hotelSlice';
import { Link } from 'react-router-dom';
function Header() {

    const minPrice = useSelector((state)=>state.hotels.minPrice);
    const maxPrice = useSelector((state)=>state.hotels.maxPrice);
    const searchTerm = useSelector((state)=>state.hotels.searchTerm);
    const dispatch = useDispatch();

    function handleSearch(e){
        e.preventDefault();
        dispatch(setPage(1));
        dispatch(setLimit(8));
        dispatch(getHotels({searchTerm:searchTerm,minval:minPrice,maxval:maxPrice,page:1,limit:8}));
    }
    return (
        <header>
            <h2>HotelsHere</h2>

            <nav>
                <Link to="/">Home</Link>
                <Link to="/about">About</Link>
                <Link to="/contact">Contact</Link>
                <form onSubmit={handleSearch}>
                <input type="text" id="search" placeholder="Search..." value={searchTerm} onChange={(e)=>dispatch(setSearchTerm(e.target.value))}/>
                <button type="submit">Search</button>
                </form>
            </nav>
        </header>
    );
}

export default Header;