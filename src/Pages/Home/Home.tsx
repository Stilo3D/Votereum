import './Home.css';
import Logo from '../../Assets/Votereum.png';
import Button from '../../Components/Button/Button';
import { PATHS, TITLE } from '../../utils/consts';
import { Contract } from 'ethers';
import { getContract } from '../../contract/contract';
import { useEffect, useState } from 'react';

const Home = () => {
    const [contract, setContract] = useState<Contract>();

    async function sendTx() {
        console.log(await contract?.showCount(), ' - before vote');
        const tx = await contract?.doTransaction();
        await tx.wait();
        console.log(await contract?.showCount(), ' - after vote');
        return contract;
    }

    useEffect(() => {
        setContract(getContract());
    }, []);

    return (
        <div className="Home">
            <div className="container">
                <div className="center-left">
                    <div className="header">
                        <h1>{TITLE}</h1>
                    </div>
                    <div className="title">
                        Najnowszy System e-wyborów oparty o technologię
                        Blockchain
                    </div>
                    <div className="button-container">
                        <Button text="Zaloguj sie" link={PATHS.Login} />
                        <Button
                            text="Wyślij transakcję"
                            onClick={() => sendTx()}
                        />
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
