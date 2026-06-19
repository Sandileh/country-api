import { Link } from "react-router-dom";

interface Props {
  name: string;
  flag: string;
}

export default function CountryCard({
  name,
  flag
}: Props) {
  return (
    <Link
      to={`/country/${encodeURIComponent(name)}`}
      style={{
        textDecoration: "none",
        color: "inherit"
      }}
    >
      <div
        className="country-card"
        style={{
          border: "1px solid #ddd",
          borderRadius: "10px",
          padding: "10px",
          cursor: "pointer"
        }}
      >
        <img
          src={flag}
          alt={name}
          style={{
            width: "100%",
            height: "140px",
            objectFit: "cover"
          }}
        />

        <h3>{name}</h3>
      </div>
    </Link>
  );
}