const url = window.location;
export const API_URL =
    url.port !== ''
        ? `${url.protocol}//${url.hostname}:8000/api/v1/`
        : `${url.origin}/api/v1`;
export const TITLE = 'VOTEREUM';
export const PATHS = {
    Home: '/',
    About: '/about',
    Logout: '/logout',
};
