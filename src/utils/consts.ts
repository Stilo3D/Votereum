//const url = window.location;
// export const API_URL =
//     url.port !== ''
//         ? `${url.protocol}//${url.hostname}:44300/api`
//         : `${url.origin}/api`;
export const API_URL =
    process.env.NODE_ENV === 'production'
        ? 'https://votereumservice.azurewebsites.net/api'
        : 'https://localhost:44300/api';
// eslint-disable-next-line no-debugger
debugger;
// eslint-disable-next-line no-console
console.log(process.env.NODE_ENV);
// export const API_URL = 'https://192.168.1.5:44300/api';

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
    CreateVotingProcedure: '/CreateVotingProcedure',
    FillPresidentialVotingData: '/FillPresidentialVoting/',
    AddCandidates: '/AddCandidates/',
    DisplayManagerVotingsList: '/VotingsList',
    DisplayVotingResults: '/VotingResults/',
    UpdateVoting: '/UpdateVoting/',
    UpdateSession: '/UpdateSession/',
    UsersList: '/UsersList',
    Account: 'Account',
    Vote: '/Vote/',
    VoteDef: '/Vote/:votingId',
    Manage: '/Manage',
    SessionDashboard: '/Session-Dashboard/',
    CreateSessionVoting: '/CreateSessionVoting',
    AddParliamentVoting: '/AddParliamentVoting/',
    EditParliamentVoting: '/EditParliamentVoting/',
    EnvoysDashboard: '/EnvoysDashboard',
    AddSessionDates: '/AddSessionDates/',
    ResetPassword: '/ResetPassword/',
};

export const ENDPOINTS = {
    //User
    Login: '/Users/Login',
    Register: '/Users/Register',
    ValidPasswordReset: '/Users/ValidPasswordReset',
    ChangePassword: '/Users/ChangePassword',
    GetUser: '/Users/GetUser',
    GetUsers: '/Users/GetUsers',
    GetSearchedPaginatedUsers: '/Users/GetSearchedPaginatedUsers',
    GetEnvoys: '/Users/GetEnvoys',
    GetRoles: '/Users/GetRoles',
    GetManagers: '/Users/GetManagers',
    ///Voting
    GetVoting: '/Voting/GetVotingProcedure',
    GetActiveVoting: '/Voting/GetActiveVoting',
    AddCandidates: '/Voting/AddCandidates',
    OpenVoting: '/Voting/OpenVoting',
    CloseVoting: '/Voting/CloseVoting',
    GetUserVotings: 'Voting/GetUserVotings',
    SetUserRole: '/Users/SetUserRole',
    SendVote: 'Voting/Vote',
    CreateVoting: '/Voting/InsertVotingProcedure',
    UpdateVoting: '/Voting/UpdateVotingProcedure',
    UpdateVotingAsManager: '/Voting/UpdateVotingProcedureAsManager',
    GetManagerVotings: '/Voting/GetManagerUserVotings',
    GetVotingResults: '/Voting/GetVotingResults',
    GetVotingsByType: '/Voting/GetVotingsByType',
    //Sessions
    GetSessionsParliament: '/Sessions/GetSessions',
    GetSession: '/Sessions/GetSession',
    GetCurrentSession: '/Sessions/GetCurrentSession',
    GetSessionVoting: '/Sessions/GetSessionVoting',
    GetSessionVotings: '/Sessions/GetSessionVotings',
    GetSessionDates: '/Sessions/GetSessionDates',
    GetActiveSessionVotings: '/Sessions/GetActiveSessionVotings',
    GetPresentEnvoys: '/Sessions/GetPresentEnvoys',
    ConfirmPresence: '/Sessions/ConfirmPresence',
    CreateSessionVoting: '/Sessions/InsertSessionVoting',
    UpdateSessionAsManager: '/Sessions/UpdateSessionAsManager',
    UpdateSessionVoting: '/Sessions/UpdateSessionVoting',
    SetSessionStatus: '/Sessions/SetSessionStatus',
    SetSessionVotingStatus: '/Sessions/SetSessionVotingStatus',
    GetSchedule: '/Sessions/GetSchedulePoints',
    AddEditSchedulePoint: '/Sessions/AddEditSchedulePoint',
    DeleteSchedulePoint: '/Sessions/DeleteSchedulePoint',
    DeleteSessionDate: '/Sessions/DeleteSessionDate',
    SendVoteOnSessionVoting: 'Sessions/VoteOnSessionVoting',
    SendVoteOnSessionListVoting: 'Sessions/VoteOnSessionListVoting',
    AddSessionDates: '/Sessions/AddSessionDates',
};

export const KEYS = {
    ManagerVotings: 'ManagerVotings',
    ManagerParliamentVotings: 'ManagerParliamentVotings',
    ActiveVoting: 'ActiveVoting',
    SessionSchedule: 'SessionSchedule',
    SessionVotings: 'SessionVotings',
    SessionDates: 'SessionDates',
    PreparedSession: 'PreparedSession',
    PresidentialVotings: 'PresidentialVotings',
    EnvoysDashboard: 'EnvoysDashboard',
    PresenceDashboard: 'PresenceDashboard',
    ActiveSession: 'ActiveSession',
};

export const LOCALSTORAGE = {
    accessToken: 'accessToken',
    expirationToken: 'expirationToken',
    timeInterval: 1,
};
