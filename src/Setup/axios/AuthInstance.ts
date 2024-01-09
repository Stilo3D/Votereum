/* eslint-disable @typescript-eslint/no-explicit-any */
import axios from 'axios';
import { API_URL, LOCALSTORAGE } from '../../utils/consts';
import { useEffect } from 'react';
import useAuth from '../../Hooks/useAuth';

const axiosAuth = axios.create({
    baseURL: API_URL,
});

axiosAuth.interceptors.request.use(
    (config) => {
        //config.headers['Content-Type'] = 'application/json';
        const token = localStorage.getItem(LOCALSTORAGE.accessToken);
        if (token) config.headers.Authorization = `Bearer ${token}`;
        return config;
    },
    (error) => {
        Promise.reject(error);
    }
);

const UnauthorizedLogoutInterceptor = ({ children }: any) => {
    const { Logout } = useAuth();

    useEffect(() => {
        const resInterceptor = (response: any) => {
            return response;
        };

        const errInterceptor = (error: any) => {
            if (error.response.status == 401 || error.response.status == 403)
                Logout(true);
            // else {
            //     console.error('Błąd HTTP:', error.response.status);
            //     console.error('Odpowiedź:', error.response.data);
            // }

            return Promise.reject(error);
        };

        const interceptor = axiosAuth.interceptors.response.use(
            resInterceptor,
            errInterceptor
        );

        return () => axiosAuth.interceptors.response.eject(interceptor);
    }, []);

    return children;
};

export default axiosAuth;
export { UnauthorizedLogoutInterceptor };
