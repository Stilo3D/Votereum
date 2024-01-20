
using Nethereum.Contracts;
using Nethereum.Web3;
using Nethereum.Web3.Accounts;
using Votereum.Data;

namespace Votereum.Models
{
    public class ParliamentContract
    {
        public static Contract GetContract(IConfiguration _configuration)
        {
            //var abi = _configuration["Contract:abi"];
            var abi = @"[
	{
		""inputs"": [
			{
				""internalType"": ""uint256"",
				""name"": ""sessionId"",
				""type"": ""uint256""
			},
			{
				""internalType"": ""uint256"",
				""name"": ""votingId"",
				""type"": ""uint256""
			},
			{
				""internalType"": ""string[]"",
				""name"": ""votingOptions"",
				""type"": ""string[]""
			}
		],
		""name"": ""addOptionsToListVoting"",
		""outputs"": [],
		""stateMutability"": ""nonpayable"",
		""type"": ""function""
	},
	{
		""inputs"": [
			{
				""internalType"": ""uint256"",
				""name"": ""sessionId"",
				""type"": ""uint256""
			}
		],
		""name"": ""addSession"",
		""outputs"": [],
		""stateMutability"": ""nonpayable"",
		""type"": ""function""
	},
	{
		""inputs"": [
			{
				""internalType"": ""uint256"",
				""name"": ""sessionId"",
				""type"": ""uint256""
			},
			{
				""internalType"": ""uint256"",
				""name"": ""votingId"",
				""type"": ""uint256""
			},
			{
				""internalType"": ""string"",
				""name"": ""votingName"",
				""type"": ""string""
			},
			{
				""internalType"": ""string"",
				""name"": ""votingType"",
				""type"": ""string""
			}
		],
		""name"": ""addVoting"",
		""outputs"": [],
		""stateMutability"": ""nonpayable"",
		""type"": ""function""
	},
	{
		""inputs"": [
			{
				""internalType"": ""uint256"",
				""name"": ""sessionId"",
				""type"": ""uint256""
			},
			{
				""internalType"": ""string"",
				""name"": ""newStatus"",
				""type"": ""string""
			}
		],
		""name"": ""changeSessionStatus"",
		""outputs"": [],
		""stateMutability"": ""nonpayable"",
		""type"": ""function""
	},
	{
		""inputs"": [
			{
				""internalType"": ""uint256"",
				""name"": ""sessionId"",
				""type"": ""uint256""
			},
			{
				""internalType"": ""uint256"",
				""name"": ""votingId"",
				""type"": ""uint256""
			},
			{
				""internalType"": ""string"",
				""name"": ""newVotingName"",
				""type"": ""string""
			},
			{
				""internalType"": ""string"",
				""name"": ""votingType"",
				""type"": ""string""
			}
		],
		""name"": ""changeVotingName"",
		""outputs"": [],
		""stateMutability"": ""nonpayable"",
		""type"": ""function""
	},
	{
		""inputs"": [
			{
				""internalType"": ""uint256"",
				""name"": ""sessionId"",
				""type"": ""uint256""
			},
			{
				""internalType"": ""uint256"",
				""name"": ""votingId"",
				""type"": ""uint256""
			},
			{
				""internalType"": ""string"",
				""name"": ""newStatus"",
				""type"": ""string""
			},
			{
				""internalType"": ""string"",
				""name"": ""votingType"",
				""type"": ""string""
			}
		],
		""name"": ""changeVotingStatus"",
		""outputs"": [],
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
				""name"": ""sessionId"",
				""type"": ""uint256""
			},
			{
				""internalType"": ""uint256"",
				""name"": ""votingId"",
				""type"": ""uint256""
			},
			{
				""internalType"": ""uint256"",
				""name"": ""optionId"",
				""type"": ""uint256""
			},
			{
				""internalType"": ""uint256"",
				""name"": ""envoyId"",
				""type"": ""uint256""
			},
			{
				""internalType"": ""string"",
				""name"": ""envoyName"",
				""type"": ""string""
			}
		],
		""name"": ""voteInListVoting"",
		""outputs"": [],
		""stateMutability"": ""nonpayable"",
		""type"": ""function""
	},
	{
		""inputs"": [
			{
				""internalType"": ""uint256"",
				""name"": ""sessionId"",
				""type"": ""uint256""
			},
			{
				""internalType"": ""uint256"",
				""name"": ""votingId"",
				""type"": ""uint256""
			},
			{
				""internalType"": ""int256"",
				""name"": ""vote"",
				""type"": ""int256""
			},
			{
				""internalType"": ""uint256"",
				""name"": ""envoyId"",
				""type"": ""uint256""
			},
			{
				""internalType"": ""string"",
				""name"": ""envoyName"",
				""type"": ""string""
			}
		],
		""name"": ""voteInSequentialVoting"",
		""outputs"": [],
		""stateMutability"": ""nonpayable"",
		""type"": ""function""
	},
	{
		""inputs"": [
			{
				""internalType"": ""uint256"",
				""name"": ""sessionId"",
				""type"": ""uint256""
			},
			{
				""internalType"": ""uint256"",
				""name"": ""votingId"",
				""type"": ""uint256""
			}
		],
		""name"": ""getOptionsFromListVoting"",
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
			}
		],
		""stateMutability"": ""view"",
		""type"": ""function""
	},
	{
		""inputs"": [
			{
				""internalType"": ""uint256"",
				""name"": ""sessionId"",
				""type"": ""uint256""
			},
			{
				""internalType"": ""uint256"",
				""name"": ""votingId"",
				""type"": ""uint256""
			}
		],
		""name"": ""getResultsFromListVoting"",
		""outputs"": [
			{
				""components"": [
					{
						""internalType"": ""string"",
						""name"": ""name"",
						""type"": ""string""
					},
					{
						""internalType"": ""uint256"",
						""name"": ""id"",
						""type"": ""uint256""
					},
					{
						""internalType"": ""uint256"",
						""name"": ""votesNumber"",
						""type"": ""uint256""
					},
					{
						""components"": [
							{
								""internalType"": ""string"",
								""name"": ""fullname"",
								""type"": ""string""
							},
							{
								""internalType"": ""uint256"",
								""name"": ""id"",
								""type"": ""uint256""
							}
						],
						""internalType"": ""struct SessionData.EnvoyData[]"",
						""name"": ""voters"",
						""type"": ""tuple[]""
					}
				],
				""internalType"": ""struct SessionData.ListOption[]"",
				""name"": """",
				""type"": ""tuple[]""
			}
		],
		""stateMutability"": ""view"",
		""type"": ""function""
	},
	{
		""inputs"": [
			{
				""internalType"": ""uint256"",
				""name"": ""sessionId"",
				""type"": ""uint256""
			},
			{
				""internalType"": ""uint256"",
				""name"": ""votingId"",
				""type"": ""uint256""
			}
		],
		""name"": ""getResultsFromSequentialVoting"",
		""outputs"": [
			{
				""components"": [
					{
						""internalType"": ""string"",
						""name"": ""fullname"",
						""type"": ""string""
					},
					{
						""internalType"": ""uint256"",
						""name"": ""id"",
						""type"": ""uint256""
					}
				],
				""internalType"": ""struct SessionData.EnvoyData[]"",
				""name"": """",
				""type"": ""tuple[]""
			},
			{
				""components"": [
					{
						""internalType"": ""string"",
						""name"": ""fullname"",
						""type"": ""string""
					},
					{
						""internalType"": ""uint256"",
						""name"": ""id"",
						""type"": ""uint256""
					}
				],
				""internalType"": ""struct SessionData.EnvoyData[]"",
				""name"": """",
				""type"": ""tuple[]""
			},
			{
				""components"": [
					{
						""internalType"": ""string"",
						""name"": ""fullname"",
						""type"": ""string""
					},
					{
						""internalType"": ""uint256"",
						""name"": ""id"",
						""type"": ""uint256""
					}
				],
				""internalType"": ""struct SessionData.EnvoyData[]"",
				""name"": """",
				""type"": ""tuple[]""
			}
		],
		""stateMutability"": ""view"",
		""type"": ""function""
	},
	{
		""inputs"": [
			{
				""internalType"": ""uint256"",
				""name"": ""sessionId"",
				""type"": ""uint256""
			}
		],
		""name"": ""getSessionStatus"",
		""outputs"": [
			{
				""internalType"": ""string"",
				""name"": """",
				""type"": ""string""
			}
		],
		""stateMutability"": ""view"",
		""type"": ""function""
	},
	{
		""inputs"": [
			{
				""internalType"": ""uint256"",
				""name"": ""sessionId"",
				""type"": ""uint256""
			},
			{
				""internalType"": ""uint256"",
				""name"": ""votingId"",
				""type"": ""uint256""
			},
			{
				""internalType"": ""string"",
				""name"": ""votingType"",
				""type"": ""string""
			}
		],
		""name"": ""getVotingStatus"",
		""outputs"": [
			{
				""internalType"": ""string"",
				""name"": """",
				""type"": ""string""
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
            var contract = web3.Eth.GetContract(abi, _configuration["Contract:parliamentContractAddress"]);
            return contract;
        }
    }
}
