import { Navigate, Outlet } from 'react-router-dom';
import { PATHS } from '../../utils/consts';
import AuthService from '../../Services/AuthService';

const ProtectedRoutes = () => {
    const { checkTokenValidity } = AuthService();
    const log = checkTokenValidity();
    return log ? <Outlet /> : <Navigate to={PATHS.Login} />;
};

export default ProtectedRoutes;
