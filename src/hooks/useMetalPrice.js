import { useEffect, useState } from "react";
import { fetchMetalPrice } from "../services/api";

export const useMetalPrice = (metal) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const getData = async () => {
    try {
      setLoading(true);
      setError(null);

      const res = await fetchMetalPrice(metal);
      setData(res);
    } catch (err) {
      setError("Failed to fetch data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getData();

    const interval = setInterval(getData, 5000);
    return () => clearInterval(interval);
  }, [metal]);

  return { data, loading, error, refetch: getData };
};