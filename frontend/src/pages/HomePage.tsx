import { useEffect, useState } from "react";
import { getCountries } from "../api/countryApi";
import CountryCard from "../components/CountryCard";

export default function HomePage() {
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getCountries()
      .then((data) => {
        setCountries(data);
      })
      .catch(() => {
        setError("Failed to load countries");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (loading) return <h2>Loading countries...</h2>;

  if (error) return <h2>{error}</h2>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>Countries</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fill,minmax(220px,1fr))",
          gap: "20px",
        }}
      >
        {countries.map((country: any) => (
          <CountryCard
            key={country.name}
            name={country.name}
            flag={country.flag}
          />
        ))}
      </div>
    </div>
  );
}