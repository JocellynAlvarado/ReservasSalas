import axios from "axios";

const URL_BASE =
  window.location.hostname === "localhost"
    ? "http://localhost:5124/"
    : "https://reservas.cistel.com.mx/api";
console.log(window.location.hostname);
console.log(URL_BASE);

const api = axios.create({
  baseURL: URL_BASE,
});

export default api;
