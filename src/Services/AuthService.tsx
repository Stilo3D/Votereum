import React, { useEffect } from "react";
import { LOCALSTORAGE, PATHS } from "../utils/consts";

class AuthService {
  static Logout = () => {
    localStorage.removeItem(LOCALSTORAGE.accessToken);
    localStorage.removeItem(LOCALSTORAGE.expirationToken);
  }

  static checkTokenValidity = () => {
    const token = localStorage.getItem(LOCALSTORAGE.accessToken);
    const tokenExpiration = localStorage.getItem(LOCALSTORAGE.expirationToken);
    if (token && tokenExpiration) {
      const currentTime = new Date().getTime();
      const expirationTime = new Date(tokenExpiration).getTime();

      if (currentTime >= expirationTime) {
        console.log("Token wygasł.");
        console.log(currentTime,expirationTime)
        AuthService.Logout(); 
        //window.location.href = PATHS.Home;
      } else {
        console.log("Token ważny do", new Date(tokenExpiration));
      }
    } else {
      console.log("Brak tokenu lub czasu wygaśnięcia w Local Storage.");
      AuthService.Logout();
    }
  }

  static startTokenValidityCheck = () => {
    AuthService.checkTokenValidity();
    const interval = LOCALSTORAGE.timeInterval*60000; //czas w miliskeundach
    const intervalId = setInterval(AuthService.checkTokenValidity, interval);
    return () => clearInterval(intervalId);
  }
}

export default AuthService;

