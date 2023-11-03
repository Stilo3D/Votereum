namespace Votereum.Utils
{
    public static class RoleAccessRights
    {
        public const string OnlyAdmin = "Admin";
        public const string OnlyManager = "Manager";
        public const string OnlyEnvoy = "Envoy";
        public const string AdminAndManager = "Admin,Manager";
        public const string ManagerAndEnvoy = "Manager,Envoy";
        public const string All = "Admin,Manager,Envoy";
    }
}
