import axios, { AxiosInstance } from "axios";

const running_option = import.meta.env.RUNNING_OPTION;
// let URL = "";
// if (running_option == "LOCAL") {
//   URL = "http://localhost:8000";
// }
const URL = "http://localhost:8000";
// const URL = "http://host.docker.internal:8000";
// Create an instance of axios with the base URL
// had to add in "withCredentials" to send cookies
const api: AxiosInstance = axios.create({
  baseURL: URL,
  withCredentials: true,
});

export default api;
