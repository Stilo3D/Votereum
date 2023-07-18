import { useNavigate } from 'react-router-dom';
import { ILogin } from '../Models/ILogin';
import { IServerResponse } from '../Models/IServerResponse';
import axiosAuth from '../Setup/axios/AuthInstance';
import { AxiosError } from 'axios';
import { API_URL, ENDPOINTS, LOCAL_STORAGE, PATHS } from '../utils/consts';
import { Buffer } from 'buffer';
import { IRegister } from '../Models/IRegister';

const useAuth = () => {
    const navigate = useNavigate();
    const formData = new FormData();

    const Login = async (data: ILogin): Promise<IServerResponse> => {
        try {
            for (const prop in data) {
                formData.append(prop, data[prop as keyof ILogin]);
            }
            const basicAuth =
                'Basic ' +
                Buffer.from(data.Pesel + ':' + data.Password, 'utf8').toString(
                    'base64'
                );

            console.log(API_URL);
            await axiosAuth.post(ENDPOINTS.Login, formData);
            localStorage.setItem(LOCAL_STORAGE.loggedIn, basicAuth);
            navigate(PATHS.Votes);
            window.location.reload();

            return { succeed: true };
        } catch (error) {
            const axiosError = error as AxiosError;

            if (axiosError.response !== undefined)
                console.log(axiosError.response.data);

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
            for (const prop in data) {
                formData.append(prop, data[prop as keyof IRegister]);
            }

            await axiosAuth.post(ENDPOINTS.Register, formData);

            navigate(PATHS.Login);
            localStorage.setItem(LOCAL_STORAGE.registered, 'registered');

            return { succeed: true };
        } catch (error) {
            const axiosError = error as AxiosError;

            if (axiosError.response !== undefined)
                console.log(axiosError.response.data);

            return {
                succeed: false,
                errorMessage:
                    axiosError.response !== undefined
                        ? axiosError.response.data
                        : 'Wystapił błąd',
            };
        }
    };
    return {
        Login,
        Register,
    };
};

export default useAuth;
