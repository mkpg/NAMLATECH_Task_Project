
const API_URL = import.meta.env.VITE_API_URL;

export async function fetchHotels(search = '',minval=0,maxval=10000, page=1,limit=8) {
    const url = new URL(API_URL);
    if (search){
        url.searchParams.set('title', search);
    }
    if (minval !== 0){
        url.searchParams.set('minPrice', minval);
    }
    if (maxval !== 10000){
        url.searchParams.set('maxPrice', maxval);
    }

    if (page !== 1) {
        url.searchParams.set('page', page);
    }
    if (limit !== 8) {
        url.searchParams.set('limit', limit);
    }

    const res = await fetch(url);
    
    if(!res.ok){
        throw new Error('Failed to fetch hotels');
    }
    const data = await res.json();
    return data;
}

export async function addHotel(hotelData) {
    const res = await fetch(API_URL, {method: 'POST', body: hotelData});
    const data = await res.json();
    if(!res.ok){
        throw new Error(data.error || data.message || 'Failed to add hotel');
    }
    return data;
}

export async function updateHotel(id, hotelData) {
    const res = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        body: hotelData
    });

    const data = await res.json();

    if (!res.ok) {
        throw new Error(data.error || 'Failed to update hotel');
    }

    return data;
}

export async function deleteHotel(id) {
    const res = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
    });

    const data = await res.json();

    if (!res.ok) {
        throw new Error(data.error || 'Failed to delete hotel');
    }

    return data;
}

export async function fetchHotelById(id) {
    const res = await fetch(`${API_URL}/${id}`);
    const data = await res.json();

    if (!res.ok) {
        throw new Error(data.error || 'Failed to fetch hotel');
    }

    return data;
}
