import { ethers } from 'ethers';
const ABI = [
    {
        inputs: [],
        stateMutability: 'nonpayable',
        type: 'constructor',
    },
    {
        inputs: [
            {
                internalType: 'address',
                name: '',
                type: 'address',
            },
        ],
        name: 'addressToAmountFunded',
        outputs: [
            {
                internalType: 'uint256',
                name: '',
                type: 'uint256',
            },
        ],
        stateMutability: 'view',
        type: 'function',
    },
    {
        inputs: [],
        name: 'doTransaction',
        outputs: [],
        stateMutability: 'nonpayable',
        type: 'function',
    },
    {
        inputs: [],
        name: 'owner',
        outputs: [
            {
                internalType: 'address',
                name: '',
                type: 'address',
            },
        ],
        stateMutability: 'view',
        type: 'function',
    },
    {
        inputs: [],
        name: 'showCount',
        outputs: [
            {
                internalType: 'uint256',
                name: '',
                type: 'uint256',
            },
        ],
        stateMutability: 'view',
        type: 'function',
    },
    {
        inputs: [],
        name: 'voteCount',
        outputs: [
            {
                internalType: 'uint256',
                name: '',
                type: 'uint256',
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
