import axios from "axios";


const axiosClient = axios.create({
    baseURL: `${import.meta.env.VITE_API_BASE_URL}/api`,  // base URL for requests
  // timeout: 5000,                       // request timeout (ms)
  // headers: {
  //   "Content-Type": "application/json"
  // }
})

export default axiosClient;