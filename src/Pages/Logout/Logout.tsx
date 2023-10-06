import AuthService from '../../Services/AuthService';
import { LOCALSTORAGE, PATHS } from "../../utils/consts";

const Logout = () => {
    //Cookies.remove(COOKIES.accessToken);
    //localStorage.removeItem(LOCALSTORAGE.accessToken)
    AuthService.Logout();
    window.location.href = PATHS.Home;
    return <div></div>;
};
export default Logout;
