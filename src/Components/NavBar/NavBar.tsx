import './NavBar.css';
import Logo from '../../Assets/Votereum.png';
import { PATHS } from '../../utils/consts';
//import Links from '../Links/Links'; ????
import { Link } from 'react-router-dom';
import Button from '../Button/Button';

const NavBar = () => {
    return (
        <nav className="NavBar">
            <Link to={PATHS.Home}>
                <img className="Logo" src={Logo} alt="Logo" />
            </Link>

            <div className="Links">
                <Link className="OneLink" to={'/xd'}>
                    O nas
                </Link>
                <div className="Button">
                    <Button text="Zaloguj się" link={PATHS.Login} />
                </div>
            </div>
        </nav>
    );
};

export default NavBar;
