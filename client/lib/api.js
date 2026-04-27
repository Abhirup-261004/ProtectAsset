import axios from "axios";

// This axios instance keeps the API base URL in one place.
const api = axios.create({
  baseURL: "http://localhost:5000/api"
});

export default api;
