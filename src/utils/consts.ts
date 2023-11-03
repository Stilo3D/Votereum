//const url = window.location;
// export const API_URL =
//     url.port !== ''
//         ? `${url.protocol}//${url.hostname}:44300/api`
//         : `${url.origin}/api`;
export const API_URL = 'https://localhost:44300/api';

export const TITLE = 'Votereum';

export const PATHS = {
    Home: '/',
    UserHome: '/Home',
    About: '/About',
    General: '/General',
    Votes: '/Votes',
    Login: '/Login',
    Register: '/Register',
    Logout: '/Logout',
    RecoveryPassword: '/RecoveryPassword',
    CreateVoting: '/CreateVoting',
    UsersList: '/UsersList',
    Account: 'Account',
    Vote: '/Vote/',
    VoteDef: '/Vote/:voteId',
    Manage: '/Manage',
};

export const ENDPOINTS = {
    Login: '/Users/Login',
    Register: '/Users/Register',
    GetUser: '/Users/GetUser',
    GetUsers: '/Users/GetUsers',
    GetSearchedPaginatedUsers: '/Users/GetSearchedPaginatedUsers',
    GetEnvoys: '/Users/GetEnvoys',
    GetRoles: '/Users/GetRoles',
    GetManagers: '/Users/GetManagers',
    GetUserVotings: 'Voting/GetUserVotings',
    SetUserRole: '/Users/SetUserRole',
    SendVote: 'Voting/Vote',
    CreateVoting: '/Voting/InsertVoting',
    UpdateVoting: '/Voting/UpdateVoting',
    GetVotingResults: '/Voting/GetVoteResults',
    GetVotingsByType: '/Voting/GetVotingsByType',
    GetSessionsParliament: '/Voting/GetSessions',
};

export const LOCALSTORAGE = {
    accessToken: 'accessToken',
    expirationToken: 'expirationToken',
    timeInterval: 5,
};
