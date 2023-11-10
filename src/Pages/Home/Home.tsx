import './Home.css';
import Logo from '../../Assets/Votereum.png';
import Img from '../../Assets/img.png';
import Button from '../../Components/Button/Button';
import { PATHS, TITLE } from '../../utils/consts';

const Home = () => {
    return (
        <div className="Home">
            <div className="container">
                <div className="center-left">
                    <div className="home-header">
                        <h1>{TITLE}</h1>
                    </div>
                    <div className="title">
                        <div className="title-text">
                            Najnowszy System e-wyborów oparty o technologię
                            Blockchain
                        </div>
                    </div>
                    <div className="button-container">
                        <Button
                            text="Zarejestruj się"
                            link={PATHS.Register}
                            className="btn"
                        />
                    </div>
                </div>
                <div className="bigLogo">
                    <img src={Logo} alt="Logo" width="550" height="550" />
                </div>
                <div className="titles">
                    <div className="title1">
                        <h3>Kafelek 1</h3>
                        <p className="title-p">
                            Lorem ipsum dolor sit amet, consectetur adipiscing
                            elit. Praesent consequat est vitae mauris placerat,
                            eu tempor nisi luctus. Sed lacus lorem, varius quis
                            fringilla ut, tempor et ex. Integer vel augue non
                            magna pulvinar sodales ut sit amet mi. Suspendisse
                            ac justo non lectus facilisis malesuada ac nec
                            justo. Phasellus sit amet porta nisi. Fusce dui
                            arcu, luctus sit amet tellus non, dictum semper est.
                            Nulla et tempor sapien, quis condimentum mauris.
                            Proin vel diam in magna sollicitudin ornare eu a
                            nisi. Etiam pharetra arcu eget dictum viverra. Cras
                            fringilla massa nunc.
                        </p>
                    </div>
                    <div className="title2">
                        <h3>Kafelek 2</h3>
                        <p className="title-p">
                            Lorem ipsum dolor sit amet, consectetur adipiscing
                            elit. Praesent consequat est vitae mauris placerat,
                            eu tempor nisi luctus. Sed lacus lorem, varius quis
                            fringilla ut, tempor et ex. Integer vel augue non
                            magna pulvinar sodales ut sit amet mi. Suspendisse
                            ac justo non lectus facilisis malesuada ac nec
                            justo. Phasellus sit amet porta nisi. Fusce dui
                            arcu, luctus sit amet tellus non, dictum semper est.
                            Nulla et tempor sapien, quis condimentum mauris.
                            Proin vel diam in magna sollicitudin ornare eu a
                            nisi. Etiam pharetra arcu eget dictum viverra. Cras
                            fringilla massa nunc.
                        </p>
                    </div>
                    <div className="title3">
                        <h3>Kafelek 3</h3>
                        <p className="title-p">
                            Lorem ipsum dolor sit amet, consectetur adipiscing
                            elit. Praesent consequat est vitae mauris placerat,
                            eu tempor nisi luctus. Sed lacus lorem, varius quis
                            fringilla ut, tempor et ex. Integer vel augue non
                            magna pulvinar sodales ut sit amet mi. Suspendisse
                            ac justo non lectus facilisis malesuada ac nec
                            justo. Phasellus sit amet porta nisi. Fusce dui
                            arcu, luctus sit amet tellus non, dictum semper est.
                            Nulla et tempor sapien, quis condimentum mauris.
                            Proin vel diam in magna sollicitudin ornare eu a
                            nisi. Etiam pharetra arcu eget dictum viverra. Cras
                            fringilla massa nunc.
                        </p>
                    </div>
                </div>
                <div className="linear-text">
                    Aplikacja, która jako pierwsza oferuje głosowanie online na
                    publicznej sieci blockchain
                </div>
                <div className="functional-title">
                    Oferowane funkcjonalności
                </div>
                <div className="functional1">
                    <h2>Wybory prezydenckie</h2>
                    <p>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                        Praesent consequat est vitae mauris placerat, eu tempor
                        nisi luctus. Sed lacus lorem, varius quis fringilla ut,
                        tempor et ex. Integer vel augue non magna pulvinar
                        sodales ut sit amet mi. Suspendisse ac justo non lectus
                        facilisis malesuada ac nec justo. Phasellus sit amet
                        porta nisi. Fusce dui arcu, luctus sit amet tellus non,
                        dictum semper est. Nulla et tempor sapien, quis
                        condimentum mauris. Proin vel diam in magna sollicitudin
                        ornare eu a nisi. Etiam pharetra arcu eget dictum
                        viverra. Cras fringilla massa nunc.
                    </p>
                </div>
                <div className="functional2">
                    <h2>Głosowania sejmowe</h2>
                    <p>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                        Praesent consequat est vitae mauris placerat, eu tempor
                        nisi luctus. Sed lacus lorem, varius quis fringilla ut,
                        tempor et ex. Integer vel augue non magna pulvinar
                        sodales ut sit amet mi. Suspendisse ac justo non lectus
                        facilisis malesuada ac nec justo. Phasellus sit amet
                        porta nisi. Fusce dui arcu, luctus sit amet tellus non,
                        dictum semper est. Nulla et tempor sapien, quis
                        condimentum mauris. Proin vel diam in magna sollicitudin
                        ornare eu a nisi. Etiam pharetra arcu eget dictum
                        viverra. Cras fringilla massa nunc.
                    </p>
                </div>
            </div>
            <div className="bottom-container">
                <div className="center-left-bottom">
                    <div className="bottom-header">
                        <h4>
                            Przetestuj technologię blockchain która podbiła
                            świat
                        </h4>
                    </div>
                    <div className="title">
                        <div className="blockchain-text">
                            Dowiedz się więcej o aplikacji przechodząc do sekcji
                            <a className="about-text"> O nas </a> lub klikając
                            poniższy przycisk
                        </div>
                    </div>
                    <div className="button-container">
                        <Button
                            text="Czytaj"
                            link="https://kriptomat.io/pl/blockchain/co-to-blockchain-technologia/"
                            className="btn secondButton"
                        />
                    </div>
                </div>
                <div className="image">
                    <img src={Img} alt="Logo" width="550" height="600" />
                </div>
            </div>
        </div>
    );
};

export default Home;
