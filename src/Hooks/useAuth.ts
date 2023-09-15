import { useNavigate } from "react-router-dom";
import { ILogin } from "../Models/ILogin";
import { IServerResponse } from "../Models/IServerResponse";
import axiosAuth from "../Setup/axios/AuthInstance";
import { AxiosError } from "axios";
import { ENDPOINTS, PATHS, LOCALSTORAGE } from "../utils/consts";
import { IRegister } from "../Models/IRegister";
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
      const accessToken = response.data.accessToken;

      const decodedToken: any = jwtDecode(accessToken);
      const expiresInUnixTimestamp = decodedToken.exp; 
      const expires = new Date(expiresInUnixTimestamp * 1000); // Przeliczamy na milisekundy
      //Cookies.set(COOKIES.accessToken, accessToken, { expires });
      // const item = {
      //   value: accessToken,
      //   expiry: expires,
      // }
      // localStorage.setItem(LOCALSTORAGE.accessToken,JSON.stringify(item))
      localStorage.setItem(LOCALSTORAGE.accessToken,accessToken)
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
      data.IDCardNumber=data.IDCardNumber.replace(/\s+/g, '');
      for (const prop in data) {
        formData.append(prop, data[prop as keyof IRegister]);
      }
      await axiosAuth.post(ENDPOINTS.Register, formData);
      //navigate(PATHS.Login);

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
