import React, { useState } from 'react';
import LandingPage from './pages/LandingPage.jsx';
import Listing from './pages/Listing.jsx';
import Order from './pages/Order.jsx';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState('landing');
  const [selectedCar, setSelectedCar] = useState(null);

  const handleExplore = () => {
    setCurrentPage('listing');
  };

  const handleOrder = (car = null) => {
    setSelectedCar(car);
    setCurrentPage('order');
  };

  const handleBackToHome = () => {
    setCurrentPage('landing');
    setSelectedCar(null);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'listing':
        return <Listing onOrder={handleOrder} onBack={handleBackToHome} />;
      case 'order':
        return <Order onBack={handleBackToHome} selectedCar={selectedCar} />;
      default:
        return <LandingPage onExplore={handleExplore} onOrder={handleOrder} />;
    }
  };

  return (
    <div className="App">
      {renderPage()}
    </div>
  );
}

export default App;