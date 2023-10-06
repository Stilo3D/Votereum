import React, { useEffect } from "react";
import { LOCALSTORAGE, PATHS } from "../utils/consts";
import useAuth from "../Hooks/useAuth";
import Logout from "../Pages/Logout/Logout";
import jwtDecode from "jwt-decode";
import useUserStore from "../Zustand/useStore";

class AuthService {
  static checkTokenValidity = () => {
    const token = localStorage.getItem(LOCALSTORAGE.accessToken);
    const tokenExpiration = localStorage.getItem(LOCALSTORAGE.expirationToken);
    if (token && tokenExpiration) {
      const currentTime = new Date().getTime();
      const expirationTime = new Date(tokenExpiration).getTime();

      if (currentTime >= expirationTime) {
        console.log("Token wygasł.");
        console.log(currentTime, expirationTime);
        Logout();
        //window.location.href = PATHS.Home;
        return false;
      } else {
        console.log("Token ważny do", new Date(tokenExpiration));
        return true;
      }
    } else {
      console.log("Brak tokenu lub czasu wygaśnięcia w Local Storage.");
      Logout();
      return false;
    }
  };

  static startTokenValidityCheck = () => {
    AuthService.checkTokenValidity();
    const interval = LOCALSTORAGE.timeInterval * 60000; //czas w miliskeundach
    const intervalId = setInterval(AuthService.checkTokenValidity, interval);
    return () => clearInterval(intervalId);
  };
}

export default AuthService;
