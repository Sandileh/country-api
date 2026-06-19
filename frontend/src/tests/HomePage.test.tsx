import { render, screen } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";

import HomePage from "../pages/HomePage";

vi.mock("../api/countryApi", () => ({
  getCountries: () =>
    Promise.resolve([
      {
        name: "South Africa",
        flag: "flag-url"
      }
    ])
}));

test(
  "renders countries",
  async () => {

    render(
      <BrowserRouter>
        <HomePage />
      </BrowserRouter>
    );

    expect(
      await screen.findByText(
        "South Africa"
      )
    ).toBeInTheDocument();
  }
);