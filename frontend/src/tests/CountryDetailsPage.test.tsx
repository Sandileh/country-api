import { render, screen } from "@testing-library/react";

import {
  MemoryRouter,
  Route,
  Routes
} from "react-router-dom";

import CountryDetailsPage
from "../pages/CountryDetailsPage";

vi.mock("../api/countryApi", () => ({
  getCountry: () =>
    Promise.resolve({
      name: "South Africa",
      capital: "Pretoria",
      population: 59308690,
      flag: "flag-url"
    })
}));

test(
  "renders details",
  async () => {

    render(
      <MemoryRouter
        initialEntries={[
          "/country/South Africa"
        ]}
      >
        <Routes>
          <Route
            path="/country/:name"
            element={
              <CountryDetailsPage />
            }
          />
        </Routes>
      </MemoryRouter>
    );

    expect(
      await screen.findByText(
        "South Africa"
      )
    ).toBeInTheDocument();

    expect(
      await screen.findByText(
        /Pretoria/
      )
    ).toBeInTheDocument();
  }
);