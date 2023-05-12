import React from "react";
import './Home.css';
import Logo from  '../../Assets/Votereum.png';
import Button from "../../Components/Button/Button";
import { TITLE } from "../../utils/consts";

const Home = () => {

    return (
        <div className="Home">
            <div className="container">
                <div className="center-left">
                    <h1>{TITLE}</h1>
                    <p>Najnowszy System e-wyborów oparty o technologię Blockchain</p>
                    <div className="button-container">
                        <Button text="Connect Wallet"/>    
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