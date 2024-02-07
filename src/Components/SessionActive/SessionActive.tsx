import React from 'react';
import { ISessionData } from '../../Models/responses/ISessionData';
import { PATHS } from '../../utils/consts';
import Tile from '../Tile/Tile';
import Button from '../Button/Button';
// import Progress from '../Progress/Progress';
import './SessionActive.css';

const SessionActive = (session: ISessionData) => {
    return (
        <>
            {session != null && (
                <div key={session.id} className="session-title">
                    <div className="session-header-container">
                        <div className="title-content">
                            <h2 className="title-header">{session.name}</h2>
                            <p className="title-description">
                                {session.description}
                            </p>
                        </div>
                        <div className="tile-container">
                            <Tile
                                text={
                                    session.statusId == 3
                                        ? 'Otwarte'
                                        : 'Zamknięte'
                                }
                                color={session.statusId == 3 ? 'green' : 'red'}
                            />
                        </div>
                    </div>
                    <div className="dates-container">
                        <h2>Daty posiedzenia:</h2>
                        {session.dates?.map((date) => (
                            <div className="session-dates-list" key={date}>
                                <p>{date}</p>
                            </div>
                        ))}
                    </div>
                    <div className="session-button">
                        <Button
                            text="Przejdź do posiedzenia"
                            link={PATHS.EnvoysDashboard}
                            className="btn"
                        />
                    </div>
                </div>
            )}
        </>
    );
};

export default SessionActive;
