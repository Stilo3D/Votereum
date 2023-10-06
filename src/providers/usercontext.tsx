import React, {
  useEffect,
  useState,
  PropsWithChildren,
  createContext,
  useCallback,
} from "react";
import { LOCALSTORAGE } from "../utils/consts";
import { UserContextProps } from "./interface";

const accessToken = localStorage.getItem(LOCALSTORAGE.accessToken);

export const UserContext = createContext<UserContextProps>(
  {} as UserContextProps
);

const UserProvider: React.FC<PropsWithChildren> = ({ children }) => {
  const [isLogged, setIsLogged] = useState(false);
  const [role, setRole] = useState("Visitor");

  const login = useCallback(() => {
    setIsLogged(true);
  }, []);

  useEffect(() => {
    if (accessToken) {
      login();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const logout = () => {
    setIsLogged(false);
    setRole("Visitor");
  };

  return (
    <UserContext.Provider
      value={{ isLogged, setIsLogged, role, setRole, login, logout }}
    >
      {children}
    </UserContext.Provider>
  );
};

export default UserProvider;
