import { useNavigate } from 'react-router-dom';
import { ILogin } from '../Models/requests/ILogin';
import { IServerResponse } from '../Models/IServerResponse';
import axiosAuth from '../Setup/axios/AuthInstance';
import { ENDPOINTS, LOCALSTORAGE, PATHS } from '../utils/consts';
import { IRegister } from '../Models/requests/IRegister';
import jwtDecode from 'jwt-decode';
import useUserStore from '../Zustand/useStore';
import { parseApiErrors } from '../utils/parseAPIErrors';

const useAuth = () => {
    const navigate = useNavigate();
    const formData = new FormData();
    const { login, logout } = useUserStore();
    const Login = async (data: ILogin): Promise<IServerResponse> => {
        try {
            for (const prop in data) {
                formData.append(prop, data[prop as keyof ILogin]);
            }

            const response = await axiosAuth.post(ENDPOINTS.Login, formData);
            const accessToken = response.data.accessToken;
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            const decodedToken: any = jwtDecode(accessToken);
            const expiresInUnixTimestamp = decodedToken.exp;
            const expires = new Date(expiresInUnixTimestamp * 1000);

            localStorage.setItem(LOCALSTORAGE.accessToken, accessToken);
            localStorage.setItem(
                LOCALSTORAGE.expirationToken,
                expires.toString()
            );
            //console.log(decodedToken);
            login({
                id: decodedToken.sub,
                name: decodedToken.name,
                surname: decodedToken.surName,
                role: decodedToken.roleName,
                roleName: decodedToken.rolePolishName,
                isEnvoy: decodedToken.isEnvoy,
            });
            navigate(PATHS.UserHome);

            return { succeed: true };
        } catch (error) {
            return parseApiErrors(error);
        }
    };
    const Register = async (data: IRegister): Promise<IServerResponse> => {
        try {
            data.IDCardNumber = data.IDCardNumber.replace(/\s+/g, '');
            for (const prop in data)
                formData.append(prop, data[prop as keyof IRegister]);

            await axiosAuth.post(ENDPOINTS.Register, formData);
            navigate(PATHS.Login + '?from=register');

            return { succeed: true };
        } catch (error) {
            return parseApiErrors(error);
        }
    };

    const Logout = (onLogin?: boolean) => {
        localStorage.removeItem(LOCALSTORAGE.accessToken);
        localStorage.removeItem(LOCALSTORAGE.expirationToken);

        logout();
        if (onLogin) navigate(PATHS.Login);
        else navigate(PATHS.Home);
    };

    return {
        Login,
        Logout,
        Register,
    };
};

export default useAuth;
