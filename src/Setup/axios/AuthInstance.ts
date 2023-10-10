import axios from "axios";
import { API_URL, LOCALSTORAGE, PATHS } from "../../utils/consts";
import AuthService from "../../Services/AuthService";
import useAuth from "../../Hooks/useAuth";
import Logout from "../../Pages/Logout/Logout";

const axiosAuth = axios.create({
  baseURL: API_URL,
});

axiosAuth.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response) {
      if (error.response.status === 401) {
        if(localStorage.getItem(LOCALSTORAGE.accessToken)!=null){
            Logout();
        }
      } else {
        console.error("Błąd HTTP:", error.response.status);
        console.error("Odpowiedź:", error.response.data);
      }
    } else {
      console.error("Nie można połączyć się z serwerem.");
    }

    return Promise.reject(error);
  }
);
export default axiosAuth;
