import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import HomePage from "./pages/HomePage";
import CountryDetailsPage from "./pages/CountryDetailsPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={<HomePage />}
        />

        <Route
          path="/country/:name"
          element={<CountryDetailsPage />}
        />
      </Routes>
    </BrowserRouter>
  );
}