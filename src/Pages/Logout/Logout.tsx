import Cookies from 'js-cookie';
import { PATHS } from '../../utils/consts';

const Logout = () => {
    Cookies.remove('auth');
    window.location.href = PATHS.Home;
    return <div></div>;
};
export default Logout;
