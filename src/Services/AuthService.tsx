/* eslint-disable no-unused-vars */
import { LOCALSTORAGE } from '../utils/consts';
import jwtDecode from 'jwt-decode';
import useUserStore from '../Zustand/useStore';
import useAuth from '../Hooks/useAuth';
// import { useSnackbar, useSnackbarHook } from '../Hooks/useSnackbar';

const AuthService = () => {
    const { login } = useUserStore();
    const { Logout } = useAuth();
    // const { showSnackbar } = useSnackbar();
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
                // showSnackbar('Zostałeś wylogowany', 'error');
                Logout(true);
                //window.location.href = PATHS.Home;
                return false;
            } else {
                console.log('Token ważny do', new Date(tokenExpiration));
                return true;
            }
        } else {
            console.log('Brak tokenu lub czasu wygaśnięcia w Local Storage.');
            Logout(false);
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
            login({
                id: decodedToken.sub,
                name: decodedToken.name,
                surname: decodedToken.surName,
                role: decodedToken.roleName,
                roleName: decodedToken.rolePolishName,
            });
        }
    };
    return { checkTokenValidity, startTokenValidityCheck, userToState };
};

export default AuthService;
