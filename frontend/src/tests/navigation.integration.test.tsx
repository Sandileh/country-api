import {
  render,
  screen
} from "@testing-library/react";

import userEvent
from "@testing-library/user-event";

import App from "../App";

vi.mock("../api/countryApi", () => ({
  getCountries: () =>
    Promise.resolve([
      {
        name: "South Africa",
        flag: "flag-url"
      }
    ]),

  getCountry: () =>
    Promise.resolve({
      name: "South Africa",
      capital: "Pretoria",
      population: 59308690,
      flag: "flag-url"
    })
}));

test(
  "user can navigate to details page",
  async () => {

    const user = userEvent.setup();

    render(<App />);

    const country =
      await screen.findByText(
        "South Africa"
      );

    await user.click(country);

    expect(
      await screen.findByText(
        /Capital/i
      )
    ).toBeInTheDocument();

    expect(
      await screen.findByText(
        /Population/i
      )
    ).toBeInTheDocument();
  }
);