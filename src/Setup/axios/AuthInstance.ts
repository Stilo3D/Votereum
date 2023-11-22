/* eslint-disable no-console */
import axios from 'axios';
import { API_URL, LOCALSTORAGE } from '../../utils/consts';
import useStore from '../../Zustand/useStore';

const axiosAuth = axios.create({
    baseURL: API_URL,
});

axiosAuth.interceptors.response.use(
    (response) => {
        return response;
    },
    (error) => {
        const { logout } = useStore();
        if (error.response) {
            if (error.response.status === 401) {
                if (localStorage.getItem(LOCALSTORAGE.accessToken) != null) {
                    logout();
                }
            } else {
                console.error('Błąd HTTP:', error.response.status);
                console.error('Odpowiedź:', error.response.data);
            }
        } else {
            console.error('Nie można połączyć się z serwerem.');
        }

        return Promise.reject(error);
    }
);
export default axiosAuth;
