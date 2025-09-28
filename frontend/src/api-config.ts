import axios from "axios";

let url: string;

if (
  window.location.hostname === "localhost" ||
  window.location.hostname === "127.0.0.1"
) {
  url = "http://localhost:5000";
} else {
  url = "";
}

export const apiClient = axios.create({
  baseURL: url,
  timeout: 60000,
  withCredentials: true,
});
