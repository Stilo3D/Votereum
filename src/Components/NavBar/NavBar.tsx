import './NavBar.css';
import Logo from '../../Assets/Votereum.png';
import { PATHS } from '../../utils/consts';
import { Link } from 'react-router-dom';
import Button from '../Button/Button';
import useUserStore from '../../Zustand/useStore';

const NavBar = () => {
    //const { Logout } = useAuth();
    //const { role } = useContext(UserContext);
    const { user, isLogged } = useUserStore();

    return (
        <nav className="NavBar">
            <Link to={PATHS.Home}>
                <img className="Logo" src={Logo} alt="Logo" />
            </Link>

            <div className="Links">
                {user?.role === 'Admin' && (
                    <Link className="OneLink" to={PATHS.CreateVoting}>
                        Zarządzaj
                    </Link>
                )}
                {user?.role !== 'Visitor' && (
                    <Link className="OneLink" to={'/xd'}>
                        Konto
                    </Link>
                )}
                {user?.role === 'Visitor' && (
                    <Link className="OneLink" to={'/xd'}>
                        O nas
                    </Link>
                )}

                {isLogged == false ? null : (
                    <Link className="OneLink" to={PATHS.ChangeRoles}>
                        Zarządzaj rolami
                    </Link>
                )}
                {isLogged == false ? (
                    <div className="Button">
                        <Button text="Zaloguj się" link={PATHS.Login} />
                    </div>
                ) : (
                    <Link className="OneLink" to={PATHS.Logout}>
                        Wyloguj
                    </Link>
                )}
            </div>
        </nav>
    );
};

export default NavBar;
