import React, { useState, useEffect } from 'react';
import { MapPin } from 'lucide-react';
import { countries, states, cities } from '../lib/locationData';

type LocationSelectorProps = {
  onChange: (location: string) => void;
  className?: string;
};

function LocationSelector({ onChange, className = '' }: LocationSelectorProps) {
  const [selectedCountry, setSelectedCountry] = useState('');
  const [selectedState, setSelectedState] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  const [zipCode, setZipCode] = useState('');
  
  // Get available states for selected country
  const availableStates = selectedCountry ? states[selectedCountry as keyof typeof states] || [] : [];
  
  // Get available cities for selected state
  const availableCities = selectedState ? 
    Object.keys(cities[selectedState as keyof typeof cities] || {}) : [];

  // Reset dependent fields when country changes
  useEffect(() => {
    if (selectedCountry) {
      setSelectedState('');
      setSelectedCity('');
      setZipCode('');
    }
  }, [selectedCountry]);

  // Reset city and zip when state changes
  useEffect(() => {
    if (selectedState) {
      setSelectedCity('');
      setZipCode('');
    }
  }, [selectedState]);

  // Set zip code when city is selected
  useEffect(() => {
    if (selectedState && selectedCity) {
      const stateCities = cities[selectedState as keyof typeof cities];
      if (stateCities && stateCities[selectedCity]) {
        setZipCode(stateCities[selectedCity]);
      }
    }
  }, [selectedCity, selectedState]);

  // Handle location updates
  const updateLocation = () => {
    if (selectedCountry === 'OTHER') {
      onChange('Other');
      return;
    }

    if (selectedCountry && selectedState && selectedCity) {
      const countryName = countries.find(c => c.code === selectedCountry)?.name || selectedCountry;
      const stateName = states[selectedCountry as keyof typeof states]?.find(s => s.code === selectedState)?.name || selectedState;
      const location = zipCode ? 
        `${selectedCity}, ${stateName}, ${countryName} ${zipCode}` :
        `${selectedCity}, ${stateName}, ${countryName}`;
      onChange(location);
    }
  };

  // Handle country selection
  const handleCountryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const country = e.target.value;
    setSelectedCountry(country);
    
    if (country === 'OTHER') {
      onChange('Other');
    }
  };

  // Handle state selection
  const handleStateChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedState(e.target.value);
  };

  // Handle city selection
  const handleCityChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedCity(e.target.value);
  };

  // Update location when all required fields are selected
  useEffect(() => {
    updateLocation();
  }, [selectedCountry, selectedState, selectedCity, zipCode]);

  return (
    <div className={`space-y-3 ${className}`}>
      <div className="relative">
        <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
        <select
          value={selectedCountry}
          onChange={handleCountryChange}
          className="w-full pl-10 pr-3 py-2 bg-[#2a2a2a] border border-[#3a3a3a] rounded-lg focus:outline-none focus:border-blue-500"
          required
        >
          <option value="">Select Country</option>
          {countries.map((country) => (
            <option key={country.code} value={country.code}>
              {country.name}
            </option>
          ))}
        </select>
      </div>

      {selectedCountry && selectedCountry !== 'OTHER' && (
        <div className="relative">
          <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
          <select
            value={selectedState}
            onChange={handleStateChange}
            className="w-full pl-10 pr-3 py-2 bg-[#2a2a2a] border border-[#3a3a3a] rounded-lg focus:outline-none focus:border-blue-500"
            required
          >
            <option value="">Select State/Province</option>
            {availableStates.map((state) => (
              <option key={state.code} value={state.code}>
                {state.name}
              </option>
            ))}
          </select>
        </div>
      )}

      {selectedState && (
        <div className="relative">
          <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
          <select
            value={selectedCity}
            onChange={handleCityChange}
            className="w-full pl-10 pr-3 py-2 bg-[#2a2a2a] border border-[#3a3a3a] rounded-lg focus:outline-none focus:border-blue-500"
            required
          >
            <option value="">Select City</option>
            {availableCities.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
        </div>
      )}

      {zipCode && (
        <div className="relative">
          <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            type="text"
            value={zipCode}
            readOnly
            className="w-full pl-10 pr-3 py-2 bg-[#2a2a2a] border border-[#3a3a3a] rounded-lg focus:outline-none focus:border-blue-500"
          />
        </div>
      )}
    </div>
  );
}

export default LocationSelector;