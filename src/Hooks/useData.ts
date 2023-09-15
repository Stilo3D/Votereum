import { IServerResponse } from "../Models/IServerResponse";
import { AxiosError } from "axios";
import axiosAuth from "../Setup/axios/AuthInstance";
import { ENDPOINTS, LOCALSTORAGE } from "../utils/consts";
import { IUsersData } from "../Models/responses/IUsersData";

const useData = () => {
  const getUsersData = async (): Promise<IServerResponse> => {
    try {
      const response = await axiosAuth.get(ENDPOINTS.GetUsers, {
        headers: {
          authorization: 'Bearer ' + localStorage.getItem(LOCALSTORAGE.accessToken),
        },
      });
      const rawData = response.data;
      return { succeed: true, data: rawData };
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
    getUsersData,
  };
};
export default useData;
