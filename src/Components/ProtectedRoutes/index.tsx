import { useContext } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { LOCALSTORAGE, PATHS } from "../../utils/consts";
import useUserStore from "../../Zustand/useStore";
import AuthService from "../../Services/AuthService";
import jwtDecode from "jwt-decode";
//import { UserContext } from "../../Zustand/useStore";

const ProtectedRoutes = () => {
  const { isLogged } = useUserStore();
  const log = AuthService.checkTokenValidity();
  return log? <Outlet /> : <Navigate to={PATHS.Login} />;
};

export default ProtectedRoutes;
