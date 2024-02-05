using Nethereum.Contracts;
using Nethereum.Web3;
using Account = Nethereum.Web3.Accounts.Account;
using Function = Nethereum.Contracts.Function;
using Microsoft.OpenApi.Validations;
using static Votereum.Utils.SessionContractEnums;

namespace Votereum.Models
{
    public class SessionContract
    {
        private readonly IConfiguration _configuration;
        public SessionContract(IConfiguration iConfig)
        {
            _configuration = iConfig;
        }
        private Contract GetContract()
        {

            var abi = @"[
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
				""internalType"": ""string[]"",
				""name"": ""votingOptions"",
				""type"": ""string[]""
			},
			{
				""internalType"": ""uint256"",
				""name"": ""optionsNumberToChoose"",
				""type"": ""uint256""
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
			},
			{
				""internalType"": ""uint256"",
				""name"": """",
				""type"": ""uint256""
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
		""inputs"": [],
		""name"": ""getSessionsData"",
		""outputs"": [
			{
				""components"": [
					{
						""internalType"": ""uint256"",
						""name"": ""id"",
						""type"": ""uint256""
					},
					{
						""internalType"": ""enum SessionData.Statuses"",
						""name"": ""status"",
						""type"": ""uint8""
					},
					{
						""components"": [
							{
								""internalType"": ""uint256"",
								""name"": ""id"",
								""type"": ""uint256""
							},
							{
								""internalType"": ""string"",
								""name"": ""name"",
								""type"": ""string""
							},
							{
								""internalType"": ""enum SessionData.Statuses"",
								""name"": ""status"",
								""type"": ""uint8""
							},
							{
								""internalType"": ""uint256"",
								""name"": ""totalVotesNumber"",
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
								""name"": ""pro"",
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
								""name"": ""against"",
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
								""name"": ""abstain"",
								""type"": ""tuple[]""
							}
						],
						""internalType"": ""struct SessionData.SequentialVoting[]"",
						""name"": ""sequentialVotings"",
						""type"": ""tuple[]""
					},
					{
						""components"": [
							{
								""internalType"": ""uint256"",
								""name"": ""id"",
								""type"": ""uint256""
							},
							{
								""internalType"": ""string"",
								""name"": ""name"",
								""type"": ""string""
							},
							{
								""internalType"": ""enum SessionData.Statuses"",
								""name"": ""status"",
								""type"": ""uint8""
							},
							{
								""internalType"": ""uint256"",
								""name"": ""totalVotesNumber"",
								""type"": ""uint256""
							},
							{
								""internalType"": ""uint256"",
								""name"": ""optionsToChoose"",
								""type"": ""uint256""
							},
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
								""name"": ""results"",
								""type"": ""tuple[]""
							}
						],
						""internalType"": ""struct SessionData.ListVoting[]"",
						""name"": ""listVotings"",
						""type"": ""tuple[]""
					}
				],
				""internalType"": ""struct SessionData.Session[]"",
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
				""internalType"": ""uint256[]"",
				""name"": ""optionIds"",
				""type"": ""uint256[]""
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
	}
]";
            var privatek = _configuration["Contract:privateKey"];
            string net = _configuration["Contract:apiAddress"] + _configuration["Contract:apiKey"];
            var account = new Account(privatek);
            var web3 = new Web3(account, net);
            var contract = web3.Eth.GetContract(abi, _configuration["Contract:parliamentContractAddress"]);
            return contract;
        }

        public Function GetSessionContractFunction(string functionName)
        {
            return GetContract().GetFunction(functionName);
        }

        public Account GetAccount()
        {
            var account = new Account(_configuration["Contract:privateKey"]);
            return account;
        }

        public string StatusesParser(int status, bool forSessions)
        {
            if (forSessions)
            {
                switch (status)
                {
                    case 0: return ContractStatuses.notInitiated.ToString();
                    case 3: return ContractStatuses.active.ToString();
                    case 4: return ContractStatuses.suspended.ToString();
                    case 5: return ContractStatuses.closed.ToString();
                 }
            }
            else
            {
                switch (status)
                {
                    case 0: return ContractStatuses.notInitiated.ToString();
                    case 1: return ContractStatuses.active.ToString();
                    case 2: return ContractStatuses.closed.ToString();
                 }
            }
			return "";
         }
    }
}
