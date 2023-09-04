import { useNavigate } from "react-router-dom";
import { ILogin } from "../Models/ILogin";
import { IServerResponse } from "../Models/IServerResponse";
import axiosAuth from "../Setup/axios/AuthInstance";
import { AxiosError } from "axios";
import { ENDPOINTS, LOCAL_STORAGE, PATHS } from "../utils/consts";
import { IRegister } from "../Models/IRegister";
import { useState } from "react";
import Cookies from "js-cookie";
import jwtDecode from "jwt-decode";

const useAuth = () => {
  const navigate = useNavigate();
  const formData = new FormData();

  const Login = async (data: ILogin): Promise<IServerResponse> => {
    try {
      for (const prop in data) {
        formData.append(prop, data[prop as keyof ILogin]);
      }
      const response = await axiosAuth.post(ENDPOINTS.Login, formData);
      const token = response.data.token;
      console.log(token);

      const decodedToken: any = jwtDecode(token);
      //console.log(decodedToken);
      const expiresInUnixTimestamp = decodedToken.exp; // expiresIn zawiera czas wygaśnięcia w formacie timestamp
      //console.log(decodedToken)
      // Ustawienie tokena JWT w plikach cookie z odpowiednim czasem wygaśnięcia
      const expires = new Date(expiresInUnixTimestamp * 1000); // Przeliczamy na milisekundy
      //console.log(expires);
      Cookies.set("auth", token, { expires });

      //console.log(Cookies.get("auth"));
      navigate(PATHS.Votes);
      window.location.reload();

      return { succeed: true };
    } catch (error) {
      const axiosError = error as AxiosError;
      return {
        succeed: false,
        errorMessage:
          axiosError.response !== undefined
            ? axiosError.response.data
            : "Wystapił błąd",
      };
    }
  };
  const Register = async (data: IRegister): Promise<IServerResponse> => {
    try {
      for (const prop in data) {
        formData.append(prop, data[prop as keyof IRegister]);
      }

      await axiosAuth.post(ENDPOINTS.Register, formData);

      navigate(PATHS.Login);
      localStorage.setItem(LOCAL_STORAGE.registered, "registered");

      return { succeed: true };
    } catch (error) {
      const axiosError = error as AxiosError;

      return {
        succeed: false,
        errorMessage:
          axiosError.response !== undefined
            ? axiosError.response.data
            : "Wystapił błąd",
      };
    }
  };
  return {
    Login,
    Register,
  };
};

export default useAuth;
