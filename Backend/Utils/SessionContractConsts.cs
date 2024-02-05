namespace Votereum.Utils
{
    public static class SessionContractEnums
    {
        public enum ContractVotingTypes
        {
            list, sequential
        }

        public enum ContractStatuses
        {
            notInitiated, active, suspended, closed //lower case as contract requires it
        }
    }
}
