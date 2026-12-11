import axios from "axios";
import { API_BASE_URL } from "./config.js";

const Api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 60000,
});

export default Api;
