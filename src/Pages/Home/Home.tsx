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
    //const [hasProvider, setHasProvider] = useState<boolean | null>(null)
    //const initialState = { accounts: [] }                
    //const [wallet, setWallet] = useState(initialState)   

    
    return (
        <div className="Home">
            <div className="container">
                <div className="center-left">
                    <h1>{TITLE}</h1>
                    <p>Najnowszy System e-wyborów oparty o technologię Blockchain</p>
                    <div className="button-container">
                        {/* <Button text="Connect Wallet" onClick={toggleModal}/>     */}
                        <Button text="Zaloguj sie" link={PATHS.Login}/>    
                    </div>
                    
                </div>
                <div className="bigLogo">
                    <img src={Logo} alt="Logo" width="550" height="550" />
                </div>
            </div>
        </div>
    );
};

export default Home;