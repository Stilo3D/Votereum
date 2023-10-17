import { LOCALSTORAGE } from '../utils/consts';
import Logout from '../Pages/Logout/Logout';
import jwtDecode from 'jwt-decode';
import useUserStore from '../Zustand/useStore';

const AuthService = () => {
    const { login } = useUserStore();
    const checkTokenValidity = () => {
        const token = localStorage.getItem(LOCALSTORAGE.accessToken);
        const tokenExpiration = localStorage.getItem(
            LOCALSTORAGE.expirationToken
        );
        if (token && tokenExpiration) {
            const currentTime = new Date().getTime();
            const expirationTime = new Date(tokenExpiration).getTime();

            if (currentTime >= expirationTime) {
                console.log('Token wygasł.');
                console.log(currentTime, expirationTime);
                Logout();
                //window.location.href = PATHS.Home;
                return false;
            } else {
                console.log('Token ważny do', new Date(tokenExpiration));
                return true;
            }
        } else {
            console.log('Brak tokenu lub czasu wygaśnięcia w Local Storage.');
            Logout();
            return false;
        }
    };

    const startTokenValidityCheck = () => {
        checkTokenValidity();
        const interval = LOCALSTORAGE.timeInterval * 60000; //czas w miliskeundach
        const intervalId = setInterval(checkTokenValidity, interval);
        return () => clearInterval(intervalId);
    };
    const userToState = () => {
        const token = localStorage.getItem(LOCALSTORAGE.accessToken);
        if (token) {
            //loginContext();
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            const decodedToken: any = jwtDecode(token);
            // eslint-disable-next-line no-debugger
            login({ id: decodedToken.sub, role: decodedToken.roleName });
        }
    };
    return { checkTokenValidity, startTokenValidityCheck, userToState };
};

export default AuthService;
