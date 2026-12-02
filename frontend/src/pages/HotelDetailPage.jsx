
import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchHotelById } from '../features/hotels/hotelAPI';
import { Helmet } from 'react-helmet-async';

function HotelDetailPage() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [hotel, setHotel] = useState(null);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function loadHotel() {
            try {
                setLoading(true);
                const data = await fetchHotelById(id);
                setHotel(data);
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        }

        loadHotel();
    }, [id]);

    if (loading) return <p>Loading hotel...</p>;
    if (error) return <p>Error: {error}</p>;
    if (!hotel) return <p>Hotel not found</p>;

    const imageUrl = `http://localhost:5000/${hotel.image.replace(/\\/g, '/')}`;

    return (
        <main>
            <Helmet>
                <title>{hotel.title} | HotelsHere</title>
                <meta
            name="description"
            content={hotel.description}
                />
            </Helmet>
            <button onClick={() => navigate('/')}>Back to Hotels</button>

            <h1>{hotel.title}</h1>

            <img
                src={imageUrl}
                alt={hotel.title}
                width="400"
            />

            <p>{hotel.description}</p>
            <h3>Price: ${hotel.price}</h3>
            <p>Latitude: {hotel.latitude}</p>
            <p>Longitude: {hotel.longitude}</p>

            <h2>Hotel Location</h2>

            <iframe
                title="Hotel Location Map"
                width="100%"
                height="400"
                src={`https://maps.google.com/maps?q=${hotel.latitude},${hotel.longitude}&z=15&output=embed`}
                allowFullScreen
                loading="lazy"
            />
        </main>
    );
}

export default HotelDetailPage;
