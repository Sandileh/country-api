import { render, screen } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";

import CountryCard from "../components/CountryCard";

describe("CountryCard", () => {

  test("renders country", () => {

    render(
      <BrowserRouter>
        <CountryCard
          name="South Africa"
          flag="flag-url"
        />
      </BrowserRouter>
    );

    expect(
      screen.getByText("South Africa")
    ).toBeInTheDocument();
  });
});