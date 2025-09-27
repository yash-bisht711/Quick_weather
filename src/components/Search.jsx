import React, { useState } from "react";
import useFetch from "../CustomHooks/useFetch";

const Search = () => {
  const [city, setCity] = useState("");
  const [searchCity, setSearchCity] = useState("");
  const { data, error } = useFetch({ city: searchCity });

  const handleSearch = () => {
    setSearchCity(city);
  };

  return (
    <div className="p-4">
        <h1>Quick Weather</h1>
      <input
        type="text"
        placeholder="Enter city"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        className="border p-2 rounded"
      />
      <button
        onClick={handleSearch}
        className="ml-2 bg-blue-500 text-white px-4 py-2 rounded"
      >
        Search
      </button>

      {error && <p className="text-red-500 mt-2">{error}</p>}
      {data && (
        <div className="mt-4">
          <h2 className="text-xl font-bold">{data.name}</h2>
          <p>Temperature: {data.main.temp}°C</p>
          <p>Weather: {data.weather[0].description}</p>
        </div>
      )}
    </div>
  );
};

export default Search;
