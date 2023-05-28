import React, { useEffect, useState } from "react";
import './Home.css';
import Logo from  '../../Assets/Votereum.png';
import Button from "../../Components/Button/Button";
import { PATHS, TITLE } from "../../utils/consts";
import detectEthereumProvider from "@metamask/detect-provider";
import { useNavigate } from "react-router-dom";

const Home = () => {
    // let injectedProvider = false

    // if (typeof window.ethereum !== 'undefined') {
    // injectedProvider = true
    // console.log(window.ethereum)
    // }

    // const isMetaMask = injectedProvider ? window.ethereum.isMetaMask : false
    const navigate = useNavigate();
    const [hasProvider, setHasProvider] = useState<boolean | null>(null)
    const initialState = { accounts: [] }                
    const [wallet, setWallet] = useState(initialState)   

    useEffect(() => {
        const getProvider = async () => {
        const provider = await detectEthereumProvider({ silent: true })
        console.log(provider)
        setHasProvider(Boolean(provider)) // transform provider to true or false
        }

        getProvider()
    }, []);

    const updateWallet = async (accounts:any) => {      
        setWallet({ accounts })                           
    }                                                   

    const handleConnect = async () => {                 
        let accounts = await window.ethereum.request({    
            method: "eth_requestAccounts",                  
        })                                               
        updateWallet(accounts) 
        localStorage.setItem("address",wallet.accounts[0])
        //navigate(PATHS.About); 
        window.location.reload();                         
    }
    if(localStorage.getItem("address") !== null){  
        navigate(PATHS.About); 
    }
    return (
        <div className="Home">
            <div className="container">
                <div className="center-left">
                    <h1>{TITLE}</h1>
                    <p>Najnowszy System e-wyborów oparty o technologię Blockchain</p>
                    <div className="button-container">
                        {/* <Button text="Connect Wallet" onClick={toggleModal}/>     */}
                        <Button text="Connect Wallet" onClick={handleConnect}/>    
                    </div>
                    {/* <div>Injected Provider {hasProvider ? 'DOES' : 'DOES NOT'} Exist</div>
                    { hasProvider &&
                        <button>Connect MetaMask</button>
                    } */}
                    { wallet.accounts.length > 0 &&                 
                        <div>Wallet Accounts: { wallet.accounts[0] }</div>
                    }
                </div>
                <div className="bigLogo">
                    <img src={Logo} alt="Logo" width="550" height="550" />
                </div>
            </div>
        </div>
    );
};

export default Home;