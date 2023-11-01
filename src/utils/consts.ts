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
    AddCandidates: '/AddCandidates',
    DisplayPresidentialVotingsList: '/VotingsList-Presidential',
    ChangeRoles: '/ChangeRoles',
    Account: 'Account',
    Vote: '/Vote/',
    VoteDef: '/Vote/:voteId',
};

export const ENDPOINTS = {
    Login: '/Users/Login',
    Register: '/Users/Register',
    GetUser: '/Users/GetUser',
    GetUsers: '/Users/GetUsers',
    GetFilteredUsers: '/Users/GetFilteredUsers',
    GetEnvoys: '/Users/GetEnvoys',
    GetRoles: '/Users/GetRoles',
    GetManagers: '/Users/GetManagers',
    GetUserVotes: 'Voting/GetUserVotes',
    SetUserRole: '/Users/SetUserRole',
    SendVote: 'Voting/Vote',
    CreateVoting: '/Voting/InsertVote',
    GetManagerVotings: '/Voting/GetManagerVotings',
    GetVoteResults: '/Voting/GetVoteResults',
    GetVoteCandidates: 'Voting/GetVoteCandidates',
};

export const LOCALSTORAGE = {
    accessToken: 'accessToken',
    expirationToken: 'expirationToken',
    timeInterval: 5,
};
