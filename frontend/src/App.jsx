import Contact from './components/contact';
import About from './components/about'; 
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import HotelListingPage from './pages/HotelListingPage';
import HotelDetailPage from './pages/HotelDetailPage';

function App() {
    return (
        <>
            <Header />

            <Routes>
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/" element={<HotelListingPage />} />
                <Route path="/hotels/:id" element={<HotelDetailPage />} />
            </Routes>
        </>
    );
}

export default App;
