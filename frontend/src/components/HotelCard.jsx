
    function HotelCard({hotel}){
                        const imageUrl = `http://localhost:5000/${hotel.image.replace(/\\/g, '/')}`;

        return(
            <div className="hotel-card">
                <img src={imageUrl} alt={hotel.title} />
                <div>
                    <h3>{hotel.title}</h3>
                    <p>{hotel.description}</p>
                    <h3>${hotel.price}</h3>
                </div>
            </div>
        );
    }
    export default HotelCard;