import axios from 'axios'
import { getStoredAccessToken,setStoredAccessToken } from './authToken'


const api = axios.create({
    baseURL:'https://expensetracker-backend-9m0p.onrender.com/api',
    withCredentials:true,
    headers:{
        'Content-Type':'application/json'
    }
})




api.interceptors.request.use((config)=>{
    const token = getStoredAccessToken()
    if (token){
        config.headers.Authorization = `Bearer ${token}`
    
    }
    return config

})


api.interceptors.response.use(
  (res) => res,
  async (error) => {
    const originalRequest = error.config;

    // If 401 and not already retried
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        // Call refresh endpoint
        const res = await axios.post(
          "https://expensetracker-backend-9m0p.onrender.com/api/auth/refresh",
          {},
          { withCredentials: true }
        );

        const newAccessToken = res.data.accessToken;
        setStoredAccessToken(newAccessToken);

        // Update original request with new token and retry
        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
        return api(originalRequest);
      } catch (err) {
        // Refresh token invalid → logout user
        console.log("Refresh token failed", err);
        // Optionally: clear context and redirect to login
      }
    }

    return Promise.reject(error);
  }
);
export default api 