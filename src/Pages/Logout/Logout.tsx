//import { useNavigate } from 'react-router';
import { LOCALSTORAGE } from '../../utils/consts';
//import useUserStore from '../../Zustand/useStore';

// const navigate = useNavigate();
// const { logout } = useUserStore();
const Logout = () => {
    localStorage.removeItem(LOCALSTORAGE.accessToken);
    localStorage.removeItem(LOCALSTORAGE.expirationToken);

    //window.location.href = PATHS.Login;
    //logout();
    //navigate(PATHS.Login);
    return <div></div>;
};
export default Logout;
