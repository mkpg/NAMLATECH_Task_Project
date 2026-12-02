import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

import Header from './components/Header';
import HotelListingPage from './pages/HotelListingPage';


function App() {
  return (
    <>
      <Header />
      <HotelListingPage />
    </>
  );
}

export default App
