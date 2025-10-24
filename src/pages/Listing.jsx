import React, { useState } from 'react';
import Navbar from '../components/Navbar.jsx';
import PrimaryButton from '../components/PrimaryButton.jsx';
import Footer from '../components/Footer.jsx';
import './Listing.css';

const Listing = ({ onOrder, onBack }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const carsPerPage = 6;

  const allCars = [
    {
      id: 1,
      name: "Elite Sport GT",
      price: "$85,000",
      image: "🚗",
      type: "Sports",
      specs: ["0-60: 3.2s", "Top Speed: 186mph", "Electric Range: 320mi", "2 Seater"],
      description: "High-performance electric sports car with cutting-edge technology."
    },
    {
      id: 2,
      name: "Luxury Sedan Pro",
      price: "$95,000",
      image: "🏎️",
      type: "Luxury",
      specs: ["0-60: 4.1s", "Top Speed: 155mph", "Hybrid Engine", "5 Seater"],
      description: "Premium luxury sedan with advanced comfort features."
    },
    {
      id: 3,
      name: "Urban SUV Elite",
      price: "$78,000",
      image: "🚙",
      type: "SUV",
      specs: ["0-60: 4.8s", "7-Seater", "All-Wheel Drive", "Hybrid"],
      description: "Spacious SUV perfect for family adventures."
    },
    {
      id: 4,
      name: "City Compact",
      price: "$45,000",
      image: "🚘",
      type: "Compact",
      specs: ["0-60: 6.2s", "Electric Range: 280mi", "5 Seater", "Compact"],
      description: "Efficient and agile city car with premium features."
    },
    {
      id: 5,
      name: "Performance Coupe",
      price: "$120,000",
      image: "💨",
      type: "Sports",
      specs: ["0-60: 2.9s", "Top Speed: 200mph", "V8 Engine", "2 Seater"],
      description: "Ultimate performance machine for driving enthusiasts."
    },
    {
      id: 6,
      name: "Family Van",
      price: "$65,000",
      image: "🚐",
      type: "Van",
      specs: ["8-Seater", "Hybrid Engine", "Spacious Interior", "Family"],
      description: "Comfortable and practical family vehicle."
    },
    {
      id: 7,
      name: "Adventure 4x4",
      price: "$88,000",
      image: "🚜",
      type: "Off-road",
      specs: ["4x4 Drive", "Off-road Capable", "Diesel Engine", "Rugged"],
      description: "Built for adventure and extreme conditions."
    },
    {
      id: 8,
      name: "Executive Limo",
      price: "$150,000",
      image: "🚖",
      type: "Luxury",
      specs: ["Chauffeur Ready", "Executive Interior", "Extended Wheelbase", "Luxury"],
      description: "Ultimate luxury and comfort for executive travel."
    },
    {
      id: 9,
      name: "Eco Compact",
      price: "$42,000",
      image: "🔋",
      type: "Electric",
      specs: ["Full Electric", "Range: 350mi", "Fast Charging", "Eco"],
      description: "Environmentally friendly without compromising style."
    },
    {
      id: 10,
      name: "Sport Hybrid",
      price: "$75,000",
      image: "⚡",
      type: "Hybrid",
      specs: ["Hybrid Power", "Sport Mode", "4 Seater", "Performance"],
      description: "Combining sport performance with hybrid efficiency."
    },
    {
      id: 11,
      name: "Urban Cross",
      price: "$52,000",
      image: "🚗",
      type: "Crossover",
      specs: ["Crossover", "All-wheel Drive", "5 Seater", "Urban"],
      description: "Versatile crossover for city and weekend adventures."
    },
    {
      id: 12,
      name: "Grand Tourer",
      price: "$135,000",
      image: "🏁",
      type: "GT",
      specs: ["Grand Tourer", "Luxury Interior", "V12 Engine", "GT"],
      description: "The perfect blend of luxury and long-distance comfort."
    }
  ];

  const [filter, setFilter] = useState('All');
  const [sortBy, setSortBy] = useState('name');

  const filteredCars = allCars.filter(car => 
    filter === 'All' || car.type === filter
  ).sort((a, b) => {
    switch(sortBy) {
      case 'price':
        return parseInt(a.price.replace('$', '').replace(',', '')) - 
               parseInt(b.price.replace('$', '').replace(',', ''));
      case 'name':
        return a.name.localeCompare(b.name);
      default:
        return 0;
    }
  });

  const indexOfLastCar = currentPage * carsPerPage;
  const indexOfFirstCar = indexOfLastCar - carsPerPage;
  const currentCars = filteredCars.slice(indexOfFirstCar, indexOfLastCar);
  const totalPages = Math.ceil(filteredCars.length / carsPerPage);

  const carTypes = ['All', ...new Set(allCars.map(car => car.type))];

  return (
    <div className="listing-page">
      <Navbar onExplore={onBack} onOrder={onOrder} />
      
      <div className="listing-container">
        <div className="listing-header">
          <h1>Our Complete Collection</h1>
          <p>Discover the perfect vehicle that matches your lifestyle and preferences</p>
        </div>

        {/* Filters and Sorting */}
        <div className="filters-section">
          <div className="filter-group">
            <label>Filter by Type:</label>
            <select 
              value={filter} 
              onChange={(e) => setFilter(e.target.value)}
              className="filter-select"
            >
              {carTypes.map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>
          
          <div className="filter-group">
            <label>Sort by:</label>
            <select 
              value={sortBy} 
              onChange={(e) => setSortBy(e.target.value)}
              className="filter-select"
            >
              <option value="name">Name</option>
              <option value="price">Price</option>
            </select>
          </div>
        </div>

        {/* Cars Grid */}
        <div className="cars-grid">
          {currentCars.map(car => (
            <div key={car.id} className="car-card">
              <div className="car-image">{car.image}</div>
              <div className="car-badge">{car.type}</div>
              <div className="car-info">
                <h3>{car.name}</h3>
                <h4 className="car-price">{car.price}</h4>
                <p className="car-description">{car.description}</p>
                <ul className="car-specs">
                  {car.specs.map((spec, index) => (
                    <li key={index}>{spec}</li>
                  ))}
                </ul>
               <PrimaryButton 
  label="Customize & Order" 
  onClick={() => onOrder(car)}  // Make sure to pass the car object
  type="primary"
/>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="pagination">
            <button 
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="pagination-btn"
            >
              Previous
            </button>
            
            <div className="page-numbers">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`page-btn ${currentPage === page ? 'active' : ''}`}
                >
                  {page}
                </button>
              ))}
            </div>
            
            <button 
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="pagination-btn"
            >
              Next
            </button>
          </div>
        )}

        <div className="listing-stats">
          <p>Showing {indexOfFirstCar + 1}-{Math.min(indexOfLastCar, filteredCars.length)} of {filteredCars.length} vehicles</p>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Listing;