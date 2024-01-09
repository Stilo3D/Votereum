namespace Votereum.Utils
{
    public static class RoleAccessRights
    {
        public const string Admin = "Admin";
        public const string Manager = "Manager";
        public const string Envoy = "Envoy";
        public const string AdminAndManager = "Admin,Manager";
        public const string ManagerAndEnvoy = "Manager,Envoy";
        public const string All = "Admin,Manager,Envoy,User";
    }
}
