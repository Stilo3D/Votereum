using Nethereum.Contracts;
using Nethereum.Web3;
using Account = Nethereum.Web3.Accounts.Account;
using Function = Nethereum.Contracts.Function;

namespace Votereum.Models
{
    public class PresidentialContract
    {
        private readonly IConfiguration _configuration;
        public PresidentialContract(IConfiguration iConfig)
        {
            _configuration = iConfig;
        }
        public Contract GetContract()
        {            
            var abi = @"[
	{
		""inputs"": [
			{
				""internalType"": ""string[]"",
				""name"": ""candidatesList"",
				""type"": ""string[]""
			}
		],
		""name"": ""addCandidates"",
		""outputs"": [
			{
				""internalType"": ""string"",
				""name"": """",
				""type"": ""string""
			}
		],
		""stateMutability"": ""nonpayable"",
		""type"": ""function""
	},
	{
		""inputs"": [],
		""name"": ""addVoting"",
		""outputs"": [],
		""stateMutability"": ""nonpayable"",
		""type"": ""function""
	},
	{
		""inputs"": [],
		""name"": ""clearState"",
		""outputs"": [],
		""stateMutability"": ""nonpayable"",
		""type"": ""function""
	},
	{
		""inputs"": [],
		""name"": ""closeVoting"",
		""outputs"": [
			{
				""internalType"": ""string"",
				""name"": """",
				""type"": ""string""
			}
		],
		""stateMutability"": ""nonpayable"",
		""type"": ""function""
	},
	{
		""inputs"": [],
		""name"": ""openVoting"",
		""outputs"": [
			{
				""internalType"": ""string"",
				""name"": """",
				""type"": ""string""
			}
		],
		""stateMutability"": ""nonpayable"",
		""type"": ""function""
	},
	{
		""inputs"": [],
		""stateMutability"": ""nonpayable"",
		""type"": ""constructor""
	},
	{
		""inputs"": [
			{
				""internalType"": ""uint256"",
				""name"": ""idOfCandidate"",
				""type"": ""uint256""
			},
			{
				""internalType"": ""string"",
				""name"": ""voterId"",
				""type"": ""string""
			}
		],
		""name"": ""vote"",
		""outputs"": [],
		""stateMutability"": ""nonpayable"",
		""type"": ""function""
	},
	{
		""inputs"": [],
		""name"": ""anyVotingActive"",
		""outputs"": [
			{
				""internalType"": ""bool"",
				""name"": """",
				""type"": ""bool""
			}
		],
		""stateMutability"": ""view"",
		""type"": ""function""
	},
	{
		""inputs"": [
			{
				""internalType"": ""uint256"",
				""name"": ""idOfVoting"",
				""type"": ""uint256""
			}
		],
		""name"": ""getAllResults"",
		""outputs"": [
			{
				""internalType"": ""uint256[]"",
				""name"": """",
				""type"": ""uint256[]""
			},
			{
				""internalType"": ""string[]"",
				""name"": """",
				""type"": ""string[]""
			},
			{
				""internalType"": ""uint256[]"",
				""name"": """",
				""type"": ""uint256[]""
			}
		],
		""stateMutability"": ""view"",
		""type"": ""function""
	},
	{
		""inputs"": [],
		""name"": ""getLatestVotingId"",
		""outputs"": [
			{
				""internalType"": ""uint256"",
				""name"": """",
				""type"": ""uint256""
			}
		],
		""stateMutability"": ""view"",
		""type"": ""function""
	}
]";
            var privatek = _configuration["Contract:privateKey"];
            string net = _configuration["Contract:apiAddress"] + _configuration["Contract:apiKey"];
            var account = new Account(privatek);
            var web3 = new Web3(account, net);
            var contract = web3.Eth.GetContract(abi, _configuration["Contract:presidentialContractAddress"]);
            return contract;
        }
        public Function GetPresidentialContractFunction(string functionName)
        {
            return GetContract().GetFunction(functionName);
        }

        public Account GetAccount()
        {
            var account = new Account(_configuration["Contract:privateKey"]);
            return account;
        }
    }
}
