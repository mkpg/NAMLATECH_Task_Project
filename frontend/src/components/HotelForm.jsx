
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
    addHotel,
    updateHotel,
    getHotels,
    setPage,
    setLimit
} from '../features/hotels/hotelSlice';

function Add({ selectedHotel, onFinish }) {
    const dispatch = useDispatch();
    const [preview,setPreview] = useState(null);
    const { searchTerm, minPrice, maxPrice } = useSelector(
        (state) => state.hotels
    );

    const [formData, setFormData] = useState({
        title: '',
        description: '',
        latitude: '',
        longitude: '',
        price: '',
        image: null
    });

    useEffect(() => {
        setPreview(null);
        if (selectedHotel) {
            setFormData({
                title: selectedHotel.title,
                description: selectedHotel.description,
                latitude: selectedHotel.latitude,
                longitude: selectedHotel.longitude,
                price: selectedHotel.price,
                image: null
            });
        } else {
            setFormData({
                title: '',
                description: '',
                latitude: '',
                longitude: '',
                price: '',
                image: null
            });
        }
    }, [selectedHotel]);

    async function handleSubmit(e) {
        e.preventDefault();

        try {
            if (selectedHotel) {
                await dispatch(updateHotel({
                    id: selectedHotel.id,
                    ...formData
                })).unwrap();
            } else {
                await dispatch(addHotel(formData)).unwrap();
            }
            dispatch(setPage(1));
            dispatch(setLimit(8));
            await dispatch(getHotels({
                searchTerm,
                minval: minPrice,
                maxval: maxPrice,
                page: 1,
                limit: 8
            })).unwrap();

            onFinish();
        } catch (error) {
            console.error(error);
        }
    }

    return (
        <form className='add-hotel-form' onSubmit={handleSubmit}>
            <label htmlFor='title'>Title:</label>
            <input
                type='text'
                id='title'
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                required
            />

            <label htmlFor='description'>Description:</label>
            <input
                type='text'
                id='description'
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                required
            />

            <label htmlFor='latitude'>Latitude:</label>
            <input
                type='number'
                id='latitude'
                value={formData.latitude}
                onChange={(e) => setFormData({ ...formData, latitude: e.target.value })}
                required
            />

            <label htmlFor='longitude'>Longitude:</label>
            <input
                type='number'
                id='longitude'
                value={formData.longitude}
                onChange={(e) => setFormData({ ...formData, longitude: e.target.value })}
                required
            />

            <label htmlFor='price'>Price:</label>
            <input
                type='number'
                id='price'
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                required
            />

            <label htmlFor='image'>Image:</label>
            <input
                type='file'
                id='image'
                accept='image/*'
                onChange={(e) => {
                    const file = e.target.files[0];
                    setFormData({ ...formData, image: file });
                    if (file) {setPreview(URL.createObjectURL(file));}
                }}
                required={!selectedHotel}
            />
            {preview && (<img className="image-preview" src={preview} alt="Hotel preview" />)}

            <div className="form-actions">
                <button type="submit">Submit</button>
                <button type="button" onClick={onFinish}>Cancel</button>
            </div>
        </form>
    );
}

function HotelForm({ selectedHotel, onFinish }) {
    const [showform, setShowform] = useState(false);

    useEffect(() => {
        if (selectedHotel) {
            setShowform(true);
        }
    }, [selectedHotel]);

    function closeForm() {
        setShowform(false);
        onFinish();
    }

    return (
        <div>
            <button onClick={() => setShowform(true)}>
                Add Hotel
            </button>

            {showform && (
                <Add
                    selectedHotel={selectedHotel}
                    onFinish={closeForm}
                />
            )}
        </div>
    );
}

export default HotelForm;
