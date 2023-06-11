import { useNavigate } from "react-router-dom";
import { ILogin } from "../Models/ILogin";
import { IServerResponse } from "../Models/IServerResponse";
import axiosAuth from "../Setup/axios/AuthInstance";
import { AxiosError } from "axios";
import { ENDPOINTS, LOCAL_STORAGE, PATHS } from "../utils/consts";
import { Buffer } from "buffer";
import { IRegister } from "../Models/IRegister";

const useAuth = () => {
  const navigate = useNavigate();
  const formData = new FormData();
  
  const Login = async (data: ILogin): Promise<IServerResponse> => {
    const forms= {Email: data.email, Password: data.password};
    try {
      // for(const prop in forms){
      //   console.log(forms);
      //   //formData.append(prop,forms[prop]);
      // }
      const basicAuth =
        "Basic " +
        Buffer.from(data.email + ":" + data.password, "utf8").toString(
          "base64"
        );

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
  const Register = async (data: IRegister): Promise<IServerResponse> => {
    const forms= {"Pesel": data.pesel,"Name":data.name,"Surname": data.surname,"Email": data.email,"Password": data.password,"RePassword":data.confPassword,"IDCardNumber":data.IDCardNr}
    try {
      // for(const prop in forms){
      //   console.log(prop);
      //   //formData.append(prop,forms[prop]);
      // }
      formData.append("Pesel", data.pesel);
      formData.append("Name", data.name);
      formData.append("Surname", data.surname);
      formData.append("Email", data.email);
      formData.append("Password", data.password);
      formData.append("RePassword", data.confPassword);
      formData.append("IDCardNumber", data.IDCardNr);
      console.log(data)
      await axiosAuth.post(ENDPOINTS.Register,formData);

      navigate(PATHS.Login);
      localStorage.setItem(LOCAL_STORAGE.registered, "registered");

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
    Register,
  };
};

export default useAuth;
