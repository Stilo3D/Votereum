import useAuth from '../../Hooks/useAuth';
import AuthService from '../../Services/AuthService';
import { LOCALSTORAGE, PATHS } from "../../utils/consts";

const Logout = () => {
    localStorage.removeItem(LOCALSTORAGE.accessToken);
    localStorage.removeItem(LOCALSTORAGE.expirationToken);

    //window.location.href = PATHS.Login;
    return <div></div>;
};
export default Logout;
