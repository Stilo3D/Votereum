import { Dispatch, SetStateAction } from "react";

export interface UserContextProps {
  isLogged: boolean;
  setIsLogged: Dispatch<SetStateAction<boolean>>;
  role: string;
  setRole: Dispatch<SetStateAction<string>>;
  login: () => void;
  logout: () => void;
}
