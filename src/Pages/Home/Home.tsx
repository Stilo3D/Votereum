import './Home.css';
import Logo from '../../Assets/Votereum.png';
import Img from '../../Assets/img.png';
import Button from '../../Components/Button/Button';
import { PATHS, TITLE } from '../../utils/consts';
import { useNavigate } from 'react-router-dom';

const Home = () => {
    const navigate = useNavigate();
    return (
        <div className="Home">
            <div className="container">
                <div className="center-left">
                    <div className="home-header">
                        <h1>{TITLE}</h1>
                    </div>
                    <div className="title">
                        <div className="title-text">
                            Najnowszy system e-wyborów oparty o technologię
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
                        <h3>Bezpieczeństwo</h3>
                        <p className="title-p">
                            Aplikacja, która zasąpiłaby tradycyjne wybory
                            powinna być przede wszystkim bezpieczna z racji
                            tego, że głosy użytkowników to bardzo wrażliwe dane,
                            które są podatne na manipulacje. Nasza aplikacja
                            jest rozwiązaniem, które zabezpiecza wszelkie luki,
                            które są widoczne w systemach tradycyjnych.
                            Bezpieczeństwo w aplikacji zapewnia nam jedyna
                            technologia, która jest odporna na ataki i
                            jakiekolwiek manipulacje głosami - Blockchain.
                        </p>
                    </div>
                    <div className="title2">
                        <h3>Szybkość</h3>
                        <p className="title-p">
                            W trakcie głosowania fizycznego, oddawanie głosów
                            przez osoby odbywa się zazwyczaj jedno po drugim
                            (powód - ograniczona liczba osób w komisjach). Aby
                            przyspieszyć proces i umożliwić głosowanie dla
                            tysięcy ludzi jednocześnie, wykorzystujemy
                            najszybsze sieci łańcuchów bloków. Do
                            przeprowadzania głosowań, Votereum wykorzystuje sieć
                            Polygon, która jest powszechnie znana z
                            nadzwyczajnej prędkości przetwarzania transakcji -
                            ponad 7 tysięcy transakcji na sekundę.
                        </p>
                    </div>
                    <div className="title3">
                        <h3>Komfort</h3>
                        <p className="title-p">
                            System Votereum został zaprojektowany z myślą
                            utrzymania jak najwyższych doświadczeń użytkownika i
                            pokonania przeszkód, jakie pojawiają się w
                            głosowaniach przeprowadzanych w fizycznych
                            placówkach. Dzięki przemyślanie zaprojektowanej
                            aplikacji, cały proces rejestracji, logowania oraz
                            oddania głosu w aplikacji nie zajmie dla żadnego
                            obywatela więcej niż 5 minut! Czy to nie oznacza, że
                            już czas najwyższy zapomnieć o podróżach do
                            najbliższej komisji wyborczej?
                        </p>
                    </div>
                </div>
                <div className="linear-text">
                    Aplikacja, która jako pierwsza oferuje głosowania online na
                    publicznej sieci blockchain
                </div>
                <div className="functional-title">Funkcjonalności</div>
                <div className="functional1">
                    <h2>Wybory prezydenckie</h2>
                    <p>
                        Jedną z głównych funkcjonalności systemu Votereum jest
                        możliwość przeprowadzania wyborów prezydenckich online
                        omijając wszelkie fizyczne przeszkody takie jak kolejki,
                        brak czasu czy nawet warunki atmosferyczne. System
                        skupia się na maksymalnym ułatwieniu procesu głosowania
                        dla obywateli poprzez intuicyjność zaprojektowanego
                        interfejsu. Dzięki temu wystarczy jedynie cztery razy
                        kliknąć w odpowiedni przycisk, aby oddać głos na
                        preferowanego kandydata.
                    </p>
                </div>
                <div className="functional2">
                    <h2>Głosowania sejmowe</h2>
                    <p>
                        Druga część aplikacji skupia się na ułatwieniu
                        przeprowadzania posiedzeń w Sejmie RP. Dzięki
                        wykorzystaniu technologii blockchain, system zapewnia
                        pełną transparentność i bezpieczeństwo głosowania.
                        Głosowania posłów są dla kraju bardzo ważną kwestią gdyż
                        to oni odpowiedzialni są za tworzenie obowiązującego nas
                        prawa. Dlatego stworzyliśmy system, który znacznie
                        ułatwii ich pracę sprawiając, że stanie się ona jeszcze
                        bardziej przyjemna.
                    </p>
                </div>
            </div>
            <div className="bottom-container">
                <div className="center-left-bottom">
                    <div className="bottom-header">
                        <h4>
                            Sprawdź technologię blockchain, która podbiła świat
                        </h4>
                    </div>
                    <div className="title">
                        <div className="blockchain-text">
                            Nie czekaj i załóż konto w aplikacji klikając
                            poniższy przycisk
                        </div>
                    </div>
                    <div className="button-container">
                        <Button
                            text="Rejestracja"
                            onClick={() => navigate(PATHS.Register)}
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
