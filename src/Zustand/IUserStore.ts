import { Dispatch, SetStateAction } from "react";

export interface IUserStore {
  isLogged: boolean;
  user: null | { id: number; role:string};
  setIsLogged: (value: boolean) => void;
  login: (userData: { id: number; role: string }) => void;
  logout: () => void;
}