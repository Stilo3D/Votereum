import { LOCALSTORAGE } from '../utils/consts';
import jwtDecode from 'jwt-decode';
import useUserStore from '../Zustand/useStore';
import useAuth from '../Hooks/useAuth';

const AuthService = () => {
    const { login } = useUserStore();
    const { Logout } = useAuth();

    const checkTokenValidity = () => {
        const token = localStorage.getItem(LOCALSTORAGE.accessToken);
        const tokenExpiration = localStorage.getItem(
            LOCALSTORAGE.expirationToken
        );
        if (token && tokenExpiration) {
            const currentTime = new Date().getTime();
            const expirationTime = new Date(tokenExpiration).getTime();

            if (currentTime >= expirationTime) {
                //console.log('Token wygasł.');
                Logout(true);
                return false;
            } else {
                return true;
            }
        } else return false;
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
                isEnvoy: decodedToken.isEnvoy,
            });
        }
    };
    return { checkTokenValidity, startTokenValidityCheck, userToState };
};

export default AuthService;
