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
        public const string ValidPasswordReset = "ValidPasswordReset";
        public const string ChangePassword = "ChangePassword";

        ///VotingsController
        public const string GetVotingProcedure = "GetVotingProcedure";
        public const string GetUserVotings = "GetUserVotings";
        public const string GetActiveVoting = "GetActiveVoting";
        public const string GetManagerUserVotings = "GetManagerUserVotings";
        public const string Vote = "Vote";
        public const string InsertVotingProcedure = "InsertVotingProcedure";
        public const string UpdateVotingProcedure = "UpdateVotingProcedure"; 
        public const string UpdateSessionAsManager = "UpdateSessionAsManager"; 
        public const string UpdateVotingProcedureAsManager = "UpdateVotingProcedureAsManager"; 
        public const string GetVotingsByType = "GetVotingsByType";
        public const string AddCandidates = "AddCandidates";
        public const string RunChecking = "RunChecking";
        public const string StopChecking = "StopChecking";
        public const string OpenVoting = "OpenVoting";
        public const string GetVotingResults = "GetVotingResults";
        public const string CloseVoting = "CloseVoting";

        ///SessionsController
        public const string GetSessions = "GetSessions";
        public const string GetSession = "GetSession";
        public const string GetCurrentSession = "GetCurrentSession";
        public const string GetSessionVotings = "GetSessionVotings";
        public const string GetSessionDates = "GetSessionDates";
        public const string GetActiveSessionVotings = "GetActiveSessionVotings";
        public const string GetSessionVoting = "GetSessionVoting";
        public const string GetPresentEnvoys = "GetPresentEnvoys";
        public const string ConfirmPresence = "ConfirmPresence";
        public const string InsertSessionVoting = "InsertSessionVoting";
        public const string UpdateSessionVoting = "UpdateSessionVoting";
        public const string SetSessionStatus = "SetSessionStatus";
        public const string SetSessionVotingStatus = "SetSessionVotingStatus";
        public const string GetSchedulePoints = "GetSchedulePoints";
        public const string AddEditSchedulePoint = "AddEditSchedulePoint";
        public const string DeleteSchedulePoint = "DeleteSchedulePoint";
        public const string DeleteSessionDate = "DeleteSessionDate";
        public const string VoteOnSessionVoting = "VoteOnSessionVoting";
        public const string VoteOnSessionListVoting = "VoteOnSessionListVoting";
        public const string AddSessionDates = "AddSessionDates";

        //Other
        public const string GetPDFResults = "GetPdfResults";
    }
}
