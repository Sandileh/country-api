import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

import { getCountry } from "../api/countryApi";

export default function CountryDetailsPage() {
  const { name } = useParams();

  const [country, setCountry] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!name) return;

    getCountry(name)
      .then(setCountry)
      .finally(() => setLoading(false));
  }, [name]);

  if (loading) {
    return <h2>Loading...</h2>;
  }

  if (!country) {
    return <h2>Country not found</h2>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <Link to="/">← Back to Countries</Link>

      <div style={{ marginTop: "20px" }}>
        <img
          src={country.flag}
          alt={country.name}
          width={500}
        />

        <h1>{country.name}</h1>

        <p>
          <strong>Capital:</strong>{" "}
          {country.capital}
        </p>

        <p>
          <strong>Population:</strong>{" "}
          {country.population.toLocaleString()}
        </p>
      </div>
    </div>
  );
}