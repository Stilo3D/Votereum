import { useNavigate } from "react-router-dom";
import { ILogin } from "../Models/ILogin";
import { IServerResponse } from "../Models/IServerResponse";
import axiosAuth from "../Setup/axios/AuthInstance";
import { AxiosError } from "axios";
import { ENDPOINTS, LOCAL_STORAGE, PATHS } from "../utils/consts";
import { Buffer } from "buffer";

const useAuth = () => {
  const navigate = useNavigate();

  const Login = async (data: ILogin): Promise<IServerResponse> => {
    try {
      const basicAuth =
        "Basic " +
        Buffer.from(data.email + ":" + data.password, "utf8").toString(
          "base64"
        );

      const formData = new FormData();
      formData.append("Email", data.email);
      formData.append("Password", data.password);

      await axiosAuth.post(ENDPOINTS.Login, formData);

      localStorage.setItem(LOCAL_STORAGE.loggedIn, basicAuth);
      navigate(PATHS.Votes);
      window.location.reload();

      return { succeed: true };
    } catch (error) {
      const axiosError = error as AxiosError;
      if (axiosError.response !== undefined)
        console.log(axiosError.response.data);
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
  };
};

export default useAuth;
