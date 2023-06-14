import React from 'react';
import './Links.css';
import { PATHS } from '../../utils/consts';

const Links = () => {
    return (
        <div className="Links">
            <a href={PATHS.Votes}>Głosowania</a>
            <a href={PATHS.About}>O nas</a>
            <a href={PATHS.Logout}>Wyloguj</a>
        </div>
    );
};

export default Links;
