
import HotelCard from "../components/HotelCard";
import { useDispatch, useSelector } from 'react-redux';
import {
    getHotels,
    setMaxPrice,
    setMinPrice,
    removeHotel,
    setPage
} from "../features/hotels/hotelSlice";
import Pagination from "../components/Pagination";
import HotelForm from "../components/HotelForm";
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

function HotelListingPage() {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const selectedState = useSelector((state) => state.hotels);
    const minPrice = selectedState.minPrice;
    const maxPrice = selectedState.maxPrice;
    const hotels = selectedState.hotels;
    const loading = selectedState.loading;
    const error = selectedState.error;
    const searchTerm = selectedState.searchTerm;
    const page = selectedState.page;
    const limit = selectedState.limit;

    const [editHotelId, setEditHotelId] = useState(null);

    const selectedHotel = hotels.find(
        (hotel) => hotel.id === editHotelId
    );

    function onEdit(hotelId) {
        setEditHotelId(hotelId);
    }

    async function onDelete(hotelId) {
        const confirmDelete = window.confirm(
            'Are you sure you want to delete this hotel?'
        );

        if (!confirmDelete) return;

        try {
            await dispatch(removeHotel(hotelId)).unwrap();

            await dispatch(getHotels({
                searchTerm,
                minval: minPrice,
                maxval: maxPrice,
                page,
                limit
            })).unwrap();

            alert('Hotel deleted successfully');
        } catch (error) {
            console.error(error);
            alert(error);
        }
    }

    function onView(hotelId) {
        navigate(`/hotels/${hotelId}`);
    }

    function finishEdit() {
        setEditHotelId(null);
    }

    useEffect(() => {
        dispatch(getHotels({
            searchTerm,
            minval: minPrice,
            maxval: maxPrice,
            page,
            limit
        }));
    }, [dispatch, page, limit]);

    return (
        <main>
            <Helmet>
                <title>HotelsHere | Hotel Listings</title>
                <meta
                    name="description"
                    content="Explore hotel listings, compare prices and discover your next stay."
                />
            </Helmet>

            <div className="add-hotel-section">
                <HotelForm
                    selectedHotel={selectedHotel}
                    onFinish={finishEdit}
                />
            </div>

            <div className="listing-layout">

                <aside className="filter-sidebar">
                    <h2>Price Range</h2>

                    <div className="price-filters">

                        <div className="price-filter">
                            <label>Minimum Price: {minPrice}</label>

                            <input
                                type="range"
                                min={0}
                                max={10000}
                                value={minPrice}
                                onChange={(e) => dispatch(setMinPrice(Number(e.target.value)))}
                            />
                        </div>

                        <div className="price-filter">
                            <label>Maximum Price: {maxPrice}</label>

                            <input
                                type="range"
                                min={0}
                                max={10000}
                                value={maxPrice}
                                onChange={(e) => dispatch(setMaxPrice(Number(e.target.value)))}
                            />
                        </div>

                        <button onClick={() => {
                            dispatch(setPage(1));
                            dispatch(getHotels({
                                searchTerm,
                                minval: minPrice,
                                maxval: maxPrice,
                                page: 1,
                                limit
                            }));
                        }}>
                            Apply Filters
                        </button>

                    </div>
                </aside>

                <section className="listing-content">
                    <h1>Hotel Listings</h1>

                    {loading && <p>Loading...</p>}
                    {error && <p>Error: {error}</p>}

                    {!loading && !error && (
                        <div className="hotel-list">
                            {hotels.map((hotel) => (
                                <HotelCard
                                    key={hotel.id}
                                    hotel={hotel}
                                    onEdit={onEdit}
                                    onDelete={onDelete}
                                    onView={onView}
                                />
                            ))}
                        </div>
                    )}

                    <Pagination
                        page={page}
                        limit={limit}
                        count={selectedState.count}
                    />
                </section>

            </div>
        </main>
    );
}

export default HotelListingPage;
