
function HotelCard({ hotel, onEdit, onDelete, onView }) {
    const imageUrl = `http://localhost:5000/${hotel.image.replace(/\\/g, '/')}`;

    return (
        <div className="hotel-card">
            <img src={imageUrl} alt={hotel.title} />

            <div>
                <h3>{hotel.title}</h3>
               <p>{hotel.description.length > 100? hotel.description.slice(0, 100) + "...": hotel.description}</p>
                <h3>${hotel.price}</h3>

                <button onClick={() => onEdit(hotel.id)}>
                    Edit
                </button>

                <button onClick={() => onDelete(hotel.id)}>
                    Delete
                </button>

                <button onClick={() => onView(hotel.id)}>
                    View Details
                </button>
            </div>
        </div>
    );
}

export default HotelCard;
