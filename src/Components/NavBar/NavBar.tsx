import './NavBar.css';
import Logo from '../../Assets/Votereum.png';
import { PATHS } from '../../utils/consts';
import { Link } from 'react-router-dom';
import Button from '../Button/Button';
import useUserStore from '../../Zustand/useStore';
import useAuth from '../../Hooks/useAuth';
import UserAvatar from '../Avatar/Avatar';

const NavBar = () => {
    //const { Logout } = useAuth();
    //const { role } = useContext(UserContext);
    const { user, isLogged } = useUserStore();
    const { Logout } = useAuth();
    return (
        <nav className="NavBar">
            <Link to={PATHS.Home}>
                <img className="Logo" src={Logo} alt="Logo" />
            </Link>

            <div className="Links">
                {isLogged ? (
                    <Link className="OneLink" to={PATHS.UserHome}>
                        Panel główny
                    </Link>
                ) : null}
                {/* {user?.role === 'Admin' && (
                    <Link className="OneLink" to={PATHS.CreateVoting}>
                        Stwórz Głosowanie
                    </Link>
                )} */}
                {/* {user?.role !== 'Visitor' && (
                    <Link className="OneLink" to={'/xd'}>
                        Konto
                    </Link>
                )} */}
                {user?.role === 'Visitor' && (
                    <Link className="OneLink" to={'/xd'}>
                        O nas
                    </Link>
                )}

                {user?.role == 'Admin' ? (
                    <Link className="OneLink" to={PATHS.Manage}>
                        Zarządzaj
                    </Link>
                ) : user?.role == 'Manager' ? (
                    <Link
                        className="OneLink"
                        to={PATHS.DisplayManagerVotingsList}
                    >
                        Głosowania
                    </Link>
                ) : (
                    user?.role == 'Envoy' && (
                        <Link className="OneLink" to={PATHS.EnvoysDashboard}>
                            Aktualne posiedzenie sejmu
                        </Link>
                    )
                )}
                {user?.role == 'Manager' && (
                    <Link className="OneLink" to={PATHS.SessionDashboard + '1'}>
                        Aktualne posiedzenie sejmu
                    </Link>
                )}
                {isLogged == false ? (
                    <div className="Button">
                        <Button text="Zaloguj się" link={PATHS.Login} />
                    </div>
                ) : (
                    <span className="OneLink" onClick={() => Logout(false)}>
                        Wyloguj
                    </span>
                )}
                {isLogged && (
                    <UserAvatar
                        name={user?.name + ' ' + user?.surname}
                        size="50"
                    ></UserAvatar>
                )}
            </div>
        </nav>
    );
};

export default NavBar;
