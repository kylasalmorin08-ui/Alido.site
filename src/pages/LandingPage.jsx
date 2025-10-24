import React from 'react';
import Navbar from '../components/Navbar.jsx';
import PrimaryButton from '../components/PrimaryButton.jsx';
import FeatureCard from '../components/FeatureCard.jsx';
import Footer from '../components/Footer.jsx';
import './LandingPage.css';

const LandingPage = ({ onExplore, onOrder }) => {
  const features = [
    {
      icon: "⚡",
      title: "High Performance",
      description: "Experience unparalleled power with our advanced engine technology and superior handling."
    },
    {
      icon: "🎨",
      title: "Elegant Design",
      description: "Sleek, modern designs that combine aesthetics with aerodynamic efficiency."
    },
    {
      icon: "🔧",
      title: "Customization",
      description: "Personalize every aspect of your vehicle to match your style and preferences."
    },
    {
      icon: "🌱",
      title: "Eco-Friendly",
      description: "Sustainable technology that reduces environmental impact without compromising performance."
    }
  ];

  const carModels = [
    {
      name: "Elite Sport",
      price: "$85,000",
      image: "🚗",
      specs: ["0-60: 3.2s", "Top Speed: 186mph", "Electric Range: 320mi"]
    },
    {
      name: "Luxury Sedan",
      price: "$95,000",
      image: "🏎️",
      specs: ["0-60: 4.1s", "Top Speed: 155mph", "Hybrid Engine"]
    },
    {
      name: "Urban SUV",
      price: "$78,000",
      image: "🚙",
      specs: ["0-60: 4.8s", "7-Seater", "All-Wheel Drive"]
    }
  ];

  return (
    <div className="landing-page">
      <Navbar onExplore={onExplore} onOrder={onOrder} />
      
      {/* Hero Section */}
      <section id="home" className="hero-section">
        <div className="hero-content">
          <h1>Drive the Future with <span className="highlight">EliteAuto</span></h1>
          <p>Experience luxury, performance, and innovation in every journey. Discover our premium collection of vehicles designed for the modern driver.</p>
          <div className="hero-buttons">
            <PrimaryButton 
              label="Explore Models" 
              onClick={onExplore}
              type="primary"
            />
            <PrimaryButton 
              label="Book Test Drive" 
              onClick={onOrder}
              type="outline"
            />
          </div>
        </div>
        <div className="hero-image">
          <div className="car-display">🚗✨</div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="features-section">
        <div className="container">
          <h2>Why Choose EliteAuto?</h2>
          <p className="section-subtitle">Innovative features that redefine driving experience</p>
          <div className="features-grid">
            {features.map((feature, index) => (
              <FeatureCard
                key={index}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
                onClick={() => console.log(`Feature ${index + 1} clicked`)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Models Section */}
      <section id="models" className="models-section">
        <div className="container">
          <h2>Our Premium Collection</h2>
          <p className="section-subtitle">Discover our range of high-performance vehicles</p>
          <div className="models-grid">
            {carModels.map((model, index) => (
              <div key={index} className="model-card">
                <div className="model-image">{model.image}</div>
                <h3>{model.name}</h3>
                <h4>{model.price}</h4>
                <ul className="model-specs">
                  {model.specs.map((spec, specIndex) => (
                    <li key={specIndex}>{spec}</li>
                  ))}
                </ul>
                <PrimaryButton 
                  label="Learn More" 
                  onClick={onExplore}
                  type="outline"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <h2>Ready to Experience Excellence?</h2>
          <p>Join thousands of satisfied customers driving the future today.</p>
          <PrimaryButton 
            label="Start Your Order" 
            onClick={onOrder}
            type="secondary"
          />
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default LandingPage;