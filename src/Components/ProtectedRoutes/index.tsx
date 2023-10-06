import { useContext } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { PATHS } from "../../utils/consts";
import { UserContext } from "../../providers/usercontext";

const ProtectedRoutes = () => {
  const { isLogged } = useContext(UserContext);

  return isLogged ? <Outlet /> : <Navigate to={PATHS.Login} />;
};

export default ProtectedRoutes;
