import { ethers } from 'ethers';
const ABI = [
    {
        inputs: [
            {
                internalType: 'string[]',
                name: 'candidatesList',
                type: 'string[]',
            },
        ],
        name: 'addCandidates',
        outputs: [
            {
                internalType: 'string',
                name: '',
                type: 'string',
            },
        ],
        stateMutability: 'nonpayable',
        type: 'function',
    },
    {
        inputs: [
            {
                internalType: 'uint256',
                name: 'id',
                type: 'uint256',
            },
        ],
        name: 'addVoting',
        outputs: [],
        stateMutability: 'nonpayable',
        type: 'function',
    },
    {
        inputs: [],
        name: 'closeVoting',
        outputs: [
            {
                internalType: 'string',
                name: '',
                type: 'string',
            },
        ],
        stateMutability: 'nonpayable',
        type: 'function',
    },
    {
        inputs: [],
        name: 'openVoting',
        outputs: [
            {
                internalType: 'string',
                name: '',
                type: 'string',
            },
        ],
        stateMutability: 'nonpayable',
        type: 'function',
    },
    {
        inputs: [],
        stateMutability: 'nonpayable',
        type: 'constructor',
    },
    {
        inputs: [
            {
                internalType: 'string',
                name: 'name',
                type: 'string',
            },
        ],
        name: 'vote',
        outputs: [
            {
                internalType: 'string',
                name: '',
                type: 'string',
            },
        ],
        stateMutability: 'nonpayable',
        type: 'function',
    },
    {
        inputs: [],
        name: 'getAllResults',
        outputs: [
            {
                internalType: 'string[]',
                name: '',
                type: 'string[]',
            },
            {
                internalType: 'uint256[]',
                name: '',
                type: 'uint256[]',
            },
        ],
        stateMutability: 'view',
        type: 'function',
    },
];

export const getContract = function () {
    const provider = new ethers.JsonRpcProvider(
        'https://polygon-mumbai.g.alchemy.com/v2/' +
            process.env.REACT_APP_API_KEY
    );
    const signer = new ethers.Wallet(
        process.env.REACT_APP_ADMIN_KEY ?? '',
        provider
    );
    const contract = new ethers.Contract(
        process.env.REACT_APP_CONTRACT_KEY ?? '',
        ABI,
        signer
    );

    return contract;
};
