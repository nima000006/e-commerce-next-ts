import { languages } from "../api/api";

export const fetchLanguages = async () => {
  const response = await fetch(languages);
  if (!response.ok) {
    throw new Error("Failed to fetch languages");
  }
  return response.json();
};
