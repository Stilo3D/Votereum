import React from 'react';
import './NavBar.css';
import Logo from '../../Assets/Votereum.png';
import { LOCAL_STORAGE, PATHS, TITLE } from '../../utils/consts';
import Links from '../Links/Links';

const NavBar = () => {
    return (
        <nav className="NavBar">
            <div className="Logo">
                <img src={Logo} alt="Logo" width="60" height="60" />
                <a className="HomeLink" href={PATHS.Home}>
                    {TITLE}
                </a>
                {localStorage.getItem(LOCAL_STORAGE.loggedIn) !== null ? (
                    <div className="Links">
                        <Links />
                    </div>
                ) : (
                    <div className="Links">
                        <a href={PATHS.Register}>Zarejestruj się</a>
                        <a href={PATHS.About}>O nas</a>
                    </div>
                )}
            </div>
        </nav>
    );
};

export default NavBar;
