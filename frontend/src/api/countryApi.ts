import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8000",
});

export const getCountries = async () => {
  const response = await api.get("/countries");
  return response.data;
};

export const getCountry = async (name: string) => {
  const response = await api.get(
    `/countries/${name}`
  );

  return response.data;
};