import axios from "axios";
import { useState, useEffect } from "react";

const useFetch = ({ city }) => {
  const apiKey = "9eab4493bbe3236290b9f7cdb3663930"
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(
          `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
        );
        console.log(response.data)
        setData(response.data);
        setError(null);
      } catch (err) {
        setError(err.response?.data?.message || err.message);
        setData(null);
      }
    };

    if (city) {
      fetchData();
    }
  }, [city]);

  return { data, error };
};

export default useFetch;
