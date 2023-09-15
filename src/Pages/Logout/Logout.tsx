import Cookies from 'js-cookie';
import { LOCALSTORAGE, PATHS } from '../../utils/consts';

const Logout = () => {
    //Cookies.remove(COOKIES.accessToken);
    localStorage.removeItem(LOCALSTORAGE.accessToken)
    window.location.href = PATHS.Home;
    return <div></div>;
};
export default Logout;
