namespace Votereum.Utils
{
    public static class EndpointsNames
    {
        ///UsersController
        public const string GetUsers = "GetUsers";
        public const string GetUser = "GetUser";
        public const string GetManagers = "GetManagers";
        public const string GetEnvoys = "GetEnvoys";
        public const string GetRoles = "GetRoles";
        public const string GetSearchedPaginatedUsers = "GetSearchedPaginatedUsers";
        public const string SetUserRole = "SetUserRole";
        public const string Login = "Login";
        public const string Register = "Register";

        ///VotingsController
        public const string GetVoting = "GetVoting";
        public const string GetUserVotings = "GetUserVotings";
        public const string GetManagerUserVotings = "GetManagerUserVotings";
        public const string Vote = "Vote";
        public const string InsertVoting = "InsertVoting";
        public const string UpdateVoting = "UpdateVoting";
        public const string AddCandidates = "AddCandidates";
        public const string GetVotingsByType = "GetVotingsByType";
        public const string GetSessions = "GetSessions";
        
    }
}
