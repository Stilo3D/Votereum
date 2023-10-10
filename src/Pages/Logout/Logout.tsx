import { LOCALSTORAGE } from '../../utils/consts';

const Logout = () => {
    localStorage.removeItem(LOCALSTORAGE.accessToken);
    localStorage.removeItem(LOCALSTORAGE.expirationToken);

    //window.location.href = PATHS.Login;
    return <div></div>;
};
export default Logout;
