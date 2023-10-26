/* eslint-disable no-unused-vars */
import { useNavigate } from 'react-router-dom';
import { ILogin } from '../Models/requests/ILogin';
import { IServerResponse } from '../Models/IServerResponse';
import axiosAuth from '../Setup/axios/AuthInstance';
import { AxiosError } from 'axios';
import { ENDPOINTS, LOCALSTORAGE, PATHS } from '../utils/consts';
// import { UserContext } from "../Zustand/useStore";
//import { useContext } from 'react';
import { IRegister } from '../Models/requests/IRegister';
import jwtDecode from 'jwt-decode';
import useUserStore from '../Zustand/useStore';

const useAuth = () => {
    // const {
    //   login: loginContext,
    //   logout: logoutContext,
    //   setRole,
    // } = useContext(UserContext);
    const navigate = useNavigate();
    const formData = new FormData();
    const { login, logout } = useUserStore();

    const Login = async (data: ILogin): Promise<IServerResponse> => {
        try {
            for (const prop in data) {
                formData.append(prop, data[prop as keyof ILogin]);
            }

            const response = await axiosAuth.post(ENDPOINTS.Login, formData);
            console.log(response);
            const accessToken = response.data.accessToken;
            const decodedToken: any = jwtDecode(accessToken);
            console.log(decodedToken);
            const expiresInUnixTimestamp = decodedToken.exp;
            const expires = new Date(expiresInUnixTimestamp * 1000); // Przeliczamy na milisekundy

            localStorage.setItem(LOCALSTORAGE.accessToken, accessToken);
            localStorage.setItem(
                LOCALSTORAGE.expirationToken,
                expires.toString()
            );

            //loginContext();
            //debugger;
            //login({ id: decodedToken.sub, role: decodedToken.roleName });
            login({
                id: decodedToken.sub,
                name: decodedToken.name,
                surname: decodedToken.surName,
                role: decodedToken.roleName,
                roleName: decodedToken.rolePolishName,
            });
            navigate(PATHS.UserHome);
            // window.location.reload();

            return { succeed: true };
        } catch (error) {
            const axiosError = error as AxiosError;
            return {
                succeed: false,
                errorMessage:
                    axiosError.response !== undefined
                        ? axiosError.response.data
                        : 'Wystapił błąd',
            };
        }
    };
    const Register = async (data: IRegister): Promise<IServerResponse> => {
        try {
            data.IDCardNumber = data.IDCardNumber.replace(/\s+/g, '');
            for (const prop in data) {
                formData.append(prop, data[prop as keyof IRegister]);
            }
            await axiosAuth.post(ENDPOINTS.Register, formData);
            navigate(PATHS.Login + '?from=register');

            return { succeed: true };
        } catch (error) {
            const axiosError = error as AxiosError;

            return {
                succeed: false,
                errorMessage:
                    axiosError.response !== undefined
                        ? axiosError.response.data
                        : 'Wystapił błąd',
            };
        }
    };

    const Logout = () => {
        localStorage.removeItem(LOCALSTORAGE.accessToken);
        localStorage.removeItem(LOCALSTORAGE.expirationToken);

        //logoutContext();
        logout();
        navigate(PATHS.Login);
        //navigate(PATHS.Login);
    };

    return {
        Login,
        Logout,
        Register,
    };
};

export default useAuth;
