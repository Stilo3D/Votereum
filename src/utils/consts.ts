//const url = window.location;
// export const API_URL =
//     url.port !== ''
//         ? `${url.protocol}//${url.hostname}:44300/api`
//         : `${url.origin}/api`;
export const API_URL = 'https://localhost:44300/api';

export const TITLE = 'Votereum';

export const PATHS = {
    Home: '/',
    About: '/About',
    General: '/General',
    Votes: '/Votes',
    Login: '/Login',
    Register: '/Register',
    Logout: '/Logout',
    RecoveryPassword: '/RecoveryPassword',
    CreateVoting: '/CreateVoting',
    ChangeRoles: '/ChangeRoles',
};

export const ENDPOINTS = {
    Login: '/Users/Login',
    Register: '/Users/Register',
    GetUsers: '/Users/GetUsers',
    GetFilteredUsers: '/Users/GetFilteredUsers',
    GetRoles: '/Users/GetRoles',
    GetManagePeople: '/Users/GetManagePeople',
    SetUserRole: '/Users/SetUserRole',
    CreateVoting: '/Voting/InsertVote',
};

export const LOCALSTORAGE = {
    accessToken: 'accessToken',
    expirationToken: 'expirationToken',
    timeInterval: 5,
};
