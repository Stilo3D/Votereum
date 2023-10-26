import { Navigate, Outlet } from 'react-router-dom';
import { PATHS } from '../../utils/consts';
import AuthService from '../../Services/AuthService';
//import { UserContext } from "../../Zustand/useStore";

const ProtectedRoutes = () => {
    //const { isLogged } = useUserStore();
    const { checkTokenValidity } = AuthService();
    const log = checkTokenValidity();
    return log ? <Outlet /> : <Navigate to={PATHS.Login} />;
};

export default ProtectedRoutes;
