import { IServerResponse } from "../Models/IServerResponse";
import { AxiosError } from "axios";
import axiosAuth from "../Setup/axios/AuthInstance";
import { ENDPOINTS, LOCALSTORAGE } from "../utils/consts";
import { ISetRole } from "../Models/requests/ISetRole";

const useData = () => {
  const getUsersData = async (): Promise<IServerResponse> => {
    try {
      const response = await axiosAuth.get(ENDPOINTS.GetUsers, {
        headers: {
          authorization:
            "Bearer " + localStorage.getItem(LOCALSTORAGE.accessToken),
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
  const getRolesData = async (): Promise<IServerResponse> => {
    try {
      const response = await axiosAuth.get(ENDPOINTS.GetRoles, {
        headers: {
          authorization:
            "Bearer " + localStorage.getItem(LOCALSTORAGE.accessToken),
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
  const setUserRole = async (data:ISetRole): Promise<IServerResponse> => {
    try {
      const response = await axiosAuth.post(
        ENDPOINTS.SetUserRole,
        {
          userId: data.userId,
          roleId: data.roleId
        },
        {
          headers: {
            'Content-Type': 'application/json',
            authorization:
              "Bearer " + localStorage.getItem(LOCALSTORAGE.accessToken),
          },
        }
      );
      const rawData = await response.data.message;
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
    getRolesData,
    setUserRole,
  };
};
export default useData;
