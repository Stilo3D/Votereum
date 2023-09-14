import Cookies from 'js-cookie';
import { COOKIES, PATHS } from '../../utils/consts';

const Logout = () => {
    Cookies.remove(COOKIES.accessToken);
    window.location.href = PATHS.Home;
    return <div></div>;
};
export default Logout;
