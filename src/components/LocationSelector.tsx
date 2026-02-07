import React, { useState, useEffect } from 'react';
import '../styles/LocationSelector.css';

const LocationSelector: React.FC = () => {
  const [countries, setCountries] = useState<string[]>([]);
  const [states, setStates] = useState<string[]>([]);
  const [cities, setCities] = useState<string[]>([]);

  const [selectedCountry, setSelectedCountry] = useState<string>('');
  const [selectedState, setSelectedState] = useState<string>('');
  const [selectedCity, setSelectedCity] = useState<string>('');

  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  // Fetch countries on component mount
  useEffect(() => {
    fetchCountries();
  }, []);

  const fetchCountries = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await fetch('https://location-selector.labs.crio.do/countries');
      if (!response.ok) throw new Error('Failed to fetch countries');
      const data = await response.json();
      setCountries(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      console.error('Error fetching countries:', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchStates = async (countryName: string) => {
    try {
      setLoading(true);
      setError('');
      const response = await fetch(
        `https://location-selector.labs.crio.do/country=${countryName}/states`
      );
      if (!response.ok) throw new Error('Failed to fetch states');
      const data = await response.json();
      setStates(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      console.error('Error fetching states:', err);
      setStates([]);
    } finally {
      setLoading(false);
    }
  };

  const fetchCities = async (countryName: string, stateName: string) => {
    try {
      setLoading(true);
      setError('');
      const response = await fetch(
        `https://location-selector.labs.crio.do/country=${countryName}/state=${stateName}/cities`
      );
      if (!response.ok) throw new Error('Failed to fetch cities');
      const data = await response.json();
      setCities(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      console.error('Error fetching cities:', err);
      setCities([]);
    } finally {
      setLoading(false);
    }
  };

  // Handle country selection
  const handleCountryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const country = e.target.value;
    setSelectedCountry(country);
    setSelectedState('');
    setSelectedCity('');
    setStates([]);
    setCities([]);

    if (country) {
      fetchStates(country);
    }
  };

  // Handle state selection
  const handleStateChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const state = e.target.value;
    setSelectedState(state);
    setSelectedCity('');
    setCities([]);

    if (state && selectedCountry) {
      fetchCities(selectedCountry, state);
    }
  };

  // Handle city selection
  const handleCityChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const city = e.target.value;
    setSelectedCity(city);
  };

  return (
    <div className="location-selector-container">
      <h1>Location Selection</h1>

      {error && <div className="error-message">{error}</div>}

      <div className="selector-form">
        {/* Country Dropdown */}
        <div className="dropdown-group">
          <label htmlFor="country-select">Select Country</label>
          <select
            id="country-select"
            value={selectedCountry}
            onChange={handleCountryChange}
            disabled={loading}
          >
            <option key="placeholder-country" value="">
              -- Choose a Country --
            </option>
            {countries.map((country) => (
              <option key={country} value={country}>
                {country}
              </option>
            ))}
          </select>
        </div>

        {/* State Dropdown */}
        <div className="dropdown-group">
          <label htmlFor="state-select">Select State</label>
          <select
            id="state-select"
            value={selectedState}
            onChange={handleStateChange}
            disabled={!selectedCountry || loading}
          >
            <option key="placeholder-state" value="">
              -- Choose a State --
            </option>
            {states.map((state) => (
              <option key={state} value={state}>
                {state}
              </option>
            ))}
          </select>
        </div>

        {/* City Dropdown */}
        <div className="dropdown-group">
          <label htmlFor="city-select">Select City</label>
          <select
            id="city-select"
            value={selectedCity}
            onChange={handleCityChange}
            disabled={!selectedState || loading}
          >
            <option key="placeholder-city" value="">
              -- Choose a City --
            </option>
            {cities.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Display Selection Message */}
      {selectedCity && selectedState && selectedCountry && (
        <div className="selection-message">
          <h2>
            You selected {selectedCity}, {selectedState}, {selectedCountry}
          </h2>
        </div>
      )}

      {loading && <div className="loading-message">Loading...</div>}
    </div>
  );
};

export default LocationSelector;
