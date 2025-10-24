import React, { useState } from 'react';
import Navbar from '../components/Navbar.jsx';
import PrimaryButton from '../components/PrimaryButton.jsx';
import Footer from '../components/Footer.jsx';
import './Order.css';

const Order = ({ onBack, selectedCar }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    // Personal Information
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    
    // Car Configuration
    color: 'Midnight Black',
    interior: 'Leather Black',
    wheels: '19" Alloy',
    packages: [],
    
    // Payment
    paymentMethod: 'finance',
    loanTerm: '60',
    
    // Delivery
    deliveryType: 'dealership'
  });

  // FIX: Provide default values if selectedCar is undefined
  const car = selectedCar || {
    name: "Elite Sport GT",
    price: "$85,000",
    image: "🚗",
    basePrice: 85000
  };

  const colorOptions = [
    { name: 'Midnight Black', price: 0 },
    { name: 'Arctic White', price: 0 },
    { name: 'Silver Metallic', price: 500 },
    { name: 'Deep Blue', price: 800 },
    { name: 'Ruby Red', price: 1200 }
  ];

  const interiorOptions = [
    { name: 'Leather Black', price: 0 },
    { name: 'Leather Beige', price: 0 },
    { name: 'Premium Nappa', price: 2500 },
    { name: 'Sport Seats', price: 1800 }
  ];

  const wheelOptions = [
    { name: '19" Alloy', price: 0 },
    { name: '20" Sport', price: 1500 },
    { name: '21" Premium', price: 3000 },
    { name: '21" Forged', price: 5000 }
  ];

  const packageOptions = [
    { name: 'Technology Package', price: 3500, includes: ['Advanced GPS', 'Premium Sound', 'Heads-up Display'] },
    { name: 'Performance Package', price: 7000, includes: ['Sport Suspension', 'Upgraded Brakes', 'Launch Control'] },
    { name: 'Luxury Package', price: 5500, includes: ['Massage Seats', 'Ambient Lighting', 'Premium Audio'] },
    { name: 'Safety Package', price: 2800, includes: ['360 Camera', 'Parking Assist', 'Blind Spot Monitor'] }
  ];

  const calculateTotal = () => {
    // FIX: Use safe default values
    let total = car?.basePrice || 85000;
    
    // Add color cost
    const selectedColor = colorOptions.find(c => c.name === formData.color);
    total += selectedColor?.price || 0;
    
    // Add interior cost
    const selectedInterior = interiorOptions.find(i => i.name === formData.interior);
    total += selectedInterior?.price || 0;
    
    // Add wheels cost
    const selectedWheels = wheelOptions.find(w => w.name === formData.wheels);
    total += selectedWheels?.price || 0;
    
    // Add packages cost
    formData.packages.forEach(pkgName => {
      const pkg = packageOptions.find(p => p.name === pkgName);
      total += pkg?.price || 0;
    });
    
    return total;
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handlePackageToggle = (packageName) => {
    setFormData(prev => ({
      ...prev,
      packages: prev.packages.includes(packageName)
        ? prev.packages.filter(p => p !== packageName)
        : [...prev.packages, packageName]
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    } else {
      // Handle final submission
      alert('Order placed successfully! We will contact you soon.');
      console.log('Order Details:', { ...formData, total: calculateTotal() });
    }
  };

  // FIX: Safe total calculation
  const totalPrice = calculateTotal();

  return (
    <div className="order-page">
      <Navbar onExplore={onBack} onOrder={() => {}} />
      
      <div className="order-container">
        <div className="order-header">
          <h1>Configure Your {car?.name || 'Vehicle'}</h1>
          <p>Customize every detail to create your perfect vehicle</p>
        </div>

        <div className="order-progress">
          <div className={`progress-step ${currentStep >= 1 ? 'active' : ''}`}>
            <div className="step-number">1</div>
            <span>Personal Info</span>
          </div>
          <div className={`progress-step ${currentStep >= 2 ? 'active' : ''}`}>
            <div className="step-number">2</div>
            <span>Configuration</span>
          </div>
          <div className={`progress-step ${currentStep >= 3 ? 'active' : ''}`}>
            <div className="step-number">3</div>
            <span>Payment</span>
          </div>
          <div className={`progress-step ${currentStep >= 4 ? 'active' : ''}`}>
            <div className="step-number">4</div>
            <span>Review</span>
          </div>
        </div>

        <div className="order-content">
          <div className="configuration-summary">
            <div className="car-preview">
              <div className="preview-image">{car?.image || '🚗'}</div>
              <h3>{car?.name || 'Select a Vehicle'}</h3>
              <div className="price-breakdown">
                <div className="price-item">
                  <span>Base Price</span>
                  {/* FIX: Safe price display */}
                  <span>${(car?.basePrice || 85000).toLocaleString()}</span>
                </div>
                
                {colorOptions.find(c => c.name === formData.color)?.price > 0 && (
                  <div className="price-item">
                    <span>{formData.color}</span>
                    <span>+${colorOptions.find(c => c.name === formData.color)?.price.toLocaleString()}</span>
                  </div>
                )}
                
                {interiorOptions.find(i => i.name === formData.interior)?.price > 0 && (
                  <div className="price-item">
                    <span>{formData.interior}</span>
                    <span>+${interiorOptions.find(i => i.name === formData.interior)?.price.toLocaleString()}</span>
                  </div>
                )}
                
                {wheelOptions.find(w => w.name === formData.wheels)?.price > 0 && (
                  <div className="price-item">
                    <span>{formData.wheels}</span>
                    <span>+${wheelOptions.find(w => w.name === formData.wheels)?.price.toLocaleString()}</span>
                  </div>
                )}
                
                {formData.packages.map(pkgName => {
                  const pkg = packageOptions.find(p => p.name === pkgName);
                  return pkg ? (
                    <div key={pkgName} className="price-item">
                      <span>{pkgName}</span>
                      <span>+${pkg.price.toLocaleString()}</span>
                    </div>
                  ) : null;
                })}
                
                <div className="price-total">
                  <span>Total</span>
                  {/* FIX: Safe total display */}
                  <span>${totalPrice.toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="order-form">
            {/* Step 1: Personal Information */}
            {currentStep === 1 && (
              <div className="form-step">
                <h2>Personal Information</h2>
                <div className="form-grid">
                  <div className="form-group">
                    <label>First Name *</label>
                    <input
                      type="text"
                      required
                      value={formData.firstName}
                      onChange={(e) => handleInputChange('firstName', e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label>Last Name *</label>
                    <input
                      type="text"
                      required
                      value={formData.lastName}
                      onChange={(e) => handleInputChange('lastName', e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label>Email *</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label>Phone *</label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                    />
                  </div>
                  <div className="form-group full-width">
                    <label>Address *</label>
                    <input
                      type="text"
                      required
                      value={formData.address}
                      onChange={(e) => handleInputChange('address', e.target.value)}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Car Configuration */}
            {currentStep === 2 && (
              <div className="form-step">
                <h2>Configure Your Car</h2>
                
                <div className="config-section">
                  <h3>Exterior Color</h3>
                  <div className="option-grid">
                    {colorOptions.map(color => (
                      <div
                        key={color.name}
                        className={`option-card ${formData.color === color.name ? 'selected' : ''}`}
                        onClick={() => handleInputChange('color', color.name)}
                      >
                        <div className="color-swatch" style={{ backgroundColor: getColorHex(color.name) }}></div>
                        <span>{color.name}</span>
                        {color.price > 0 && <span className="option-price">+${color.price}</span>}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="config-section">
                  <h3>Interior</h3>
                  <div className="option-grid">
                    {interiorOptions.map(interior => (
                      <div
                        key={interior.name}
                        className={`option-card ${formData.interior === interior.name ? 'selected' : ''}`}
                        onClick={() => handleInputChange('interior', interior.name)}
                      >
                        <div className="interior-preview">{interior.name.includes('Black') ? '⚫' : '🟤'}</div>
                        <span>{interior.name}</span>
                        {interior.price > 0 && <span className="option-price">+${interior.price}</span>}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="config-section">
                  <h3>Wheels</h3>
                  <div className="option-grid">
                    {wheelOptions.map(wheel => (
                      <div
                        key={wheel.name}
                        className={`option-card ${formData.wheels === wheel.name ? 'selected' : ''}`}
                        onClick={() => handleInputChange('wheels', wheel.name)}
                      >
                        <div className="wheel-preview">⚙️</div>
                        <span>{wheel.name}</span>
                        {wheel.price > 0 && <span className="option-price">+${wheel.price}</span>}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="config-section">
                  <h3>Packages</h3>
                  <div className="packages-grid">
                    {packageOptions.map(pkg => (
                      <div
                        key={pkg.name}
                        className={`package-card ${formData.packages.includes(pkg.name) ? 'selected' : ''}`}
                        onClick={() => handlePackageToggle(pkg.name)}
                      >
                        <h4>{pkg.name}</h4>
                        <p className="package-price">+${pkg.price.toLocaleString()}</p>
                        <ul className="package-features">
                          {pkg.includes.map(feature => (
                            <li key={feature}>{feature}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Payment */}
            {currentStep === 3 && (
              <div className="form-step">
                <h2>Payment Options</h2>
                
                <div className="payment-options">
                  <div className="payment-option">
                    <input
                      type="radio"
                      id="finance"
                      name="payment"
                      checked={formData.paymentMethod === 'finance'}
                      onChange={() => handleInputChange('paymentMethod', 'finance')}
                    />
                    <label htmlFor="finance">
                      <strong>Finance</strong>
                      <span>Monthly payments with competitive rates</span>
                    </label>
                  </div>
                  
                  <div className="payment-option">
                    <input
                      type="radio"
                      id="lease"
                      name="payment"
                      checked={formData.paymentMethod === 'lease'}
                      onChange={() => handleInputChange('paymentMethod', 'lease')}
                    />
                    <label htmlFor="lease">
                      <strong>Lease</strong>
                      <span>Lower monthly payments, upgrade every few years</span>
                    </label>
                  </div>
                  
                  <div className="payment-option">
                    <input
                      type="radio"
                      id="cash"
                      name="payment"
                      checked={formData.paymentMethod === 'cash'}
                      onChange={() => handleInputChange('paymentMethod', 'cash')}
                    />
                    <label htmlFor="cash">
                      <strong>Cash</strong>
                      <span>Pay in full upfront</span>
                    </label>
                  </div>
                </div>

                {formData.paymentMethod === 'finance' && (
                  <div className="loan-term">
                    <label>Loan Term (months)</label>
                    <select
                      value={formData.loanTerm}
                      onChange={(e) => handleInputChange('loanTerm', e.target.value)}
                    >
                      <option value="36">36 months</option>
                      <option value="48">48 months</option>
                      <option value="60">60 months</option>
                      <option value="72">72 months</option>
                    </select>
                    <div className="monthly-payment">
                      Estimated Payment: ${Math.round(totalPrice / parseInt(formData.loanTerm)).toLocaleString()}/month
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Step 4: Review */}
            {currentStep === 4 && (
              <div className="form-step">
                <h2>Review Your Order</h2>
                
                <div className="review-section">
                  <h3>Vehicle Details</h3>
                  <div className="review-item">
                    <span>Model:</span>
                    <span>{car?.name || 'Not selected'}</span>
                  </div>
                  <div className="review-item">
                    <span>Color:</span>
                    <span>{formData.color}</span>
                  </div>
                  <div className="review-item">
                    <span>Interior:</span>
                    <span>{formData.interior}</span>
                  </div>
                  <div className="review-item">
                    <span>Wheels:</span>
                    <span>{formData.wheels}</span>
                  </div>
                  {formData.packages.length > 0 && (
                    <div className="review-item">
                      <span>Packages:</span>
                      <span>{formData.packages.join(', ')}</span>
                    </div>
                  )}
                </div>

                <div className="review-section">
                  <h3>Personal Information</h3>
                  <div className="review-item">
                    <span>Name:</span>
                    <span>{formData.firstName} {formData.lastName}</span>
                  </div>
                  <div className="review-item">
                    <span>Contact:</span>
                    <span>{formData.email} | {formData.phone}</span>
                  </div>
                </div>

                <div className="review-section">
                  <h3>Payment</h3>
                  <div className="review-item">
                    <span>Method:</span>
                    <span>{formData.paymentMethod.charAt(0).toUpperCase() + formData.paymentMethod.slice(1)}</span>
                  </div>
                  {formData.paymentMethod === 'finance' && (
                    <div className="review-item">
                      <span>Loan Term:</span>
                      <span>{formData.loanTerm} months</span>
                    </div>
                  )}
                  <div className="review-total">
                    <span>Total Amount:</span>
                    <span>${totalPrice.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            )}

            {/* FIXED: Removed duplicate type attributes */}
            <div className="form-navigation">
              {currentStep > 1 && (
                <PrimaryButton
                  label="Back"
                  onClick={() => setCurrentStep(currentStep - 1)}
                  type="outline"
                />
              )}
              <PrimaryButton
                label={currentStep === 4 ? 'Place Order' : 'Continue'}
                type="primary"
              />
            </div>
          </form>
        </div>
      </div>

      <Footer />
    </div>
  );
};

// Helper function to get color hex (for demonstration)
const getColorHex = (colorName) => {
  const colors = {
    'Midnight Black': '#1a1a1a',
    'Arctic White': '#ffffff',
    'Silver Metallic': '#c0c0c0',
    'Deep Blue': '#1e3a8a',
    'Ruby Red': '#dc2626'
  };
  return colors[colorName] || '#666';
};

export default Order;