/* eslint-disable no-unused-vars */
import Button from '../../Components/Button/Button';
import { KEYS, PATHS } from '../../utils/consts';
import './UserHome.css';
import { IVotingData } from '../../Models/responses/IVotingData';
import Tile from '../../Components/Tile/Tile';
import Progress from '../../Components/Progress/Progress';
import { useNavigate } from 'react-router';
import useStore from '../../Zustand/useStore';
import UserAvatar from '../../Components/Avatar/Avatar';
import useVotings from '../../Hooks/useVotings';
import EmptyList from '../../Assets/EmptyList.png';
import textOnPages from '../../utils/textOnPages';
import { useQuery } from 'react-query';
import { useEffect, useState } from 'react';
import useSessions from '../../Hooks/useSessions';
import { ISessionData } from '../../Models/responses/ISessionData';
import SessionActive from '../../Components/SessionActive/SessionActive';

const UserHome = () => {
    const { getActiveVoting } = useVotings();
    const { getCurrentSession } = useSessions();
    const { setVote, user } = useStore();
    const { data: votingData, isLoading } = useQuery(
        KEYS.ActiveVoting,
        async () => await getActiveVoting()
    );
    const { data: sessionData } = useQuery(
        KEYS.ActiveSession,
        async () => await getCurrentSession()
    );
    const navigate = useNavigate();
    const [voting, setVoting] = useState<IVotingData>();
    const [session, setSession] = useState<ISessionData>();
    const [activeVotingExists, setActiveVotingExists] =
        useState<boolean>(false);

    const handleSubmit = (id: number) => {
        if (voting != undefined) setVote(voting);
        navigate(PATHS.Vote + id);
    };

    useEffect(() => {
        if (votingData?.succeed && votingData !== undefined) {
            //safely parse data if active voting exists
            const data = JSON.stringify(votingData?.data);
            const votingParsedData = JSON.parse(data);
            const vData: IVotingData = votingParsedData.voting;
            setVoting(vData);
            setActiveVotingExists(true);
        } else setActiveVotingExists(false);

        if (sessionData?.succeed && sessionData !== undefined) {
            const data = JSON.stringify(sessionData?.data);
            const sessionsData = JSON.parse(data);
            const session: ISessionData = sessionsData;
            setSession(session);
        }
    }, [votingData, sessionData]);

    return (
        <div className="container-wrapper">
            <div className="votes-container">
                {voting != null && activeVotingExists ? (
                    <div key={voting.id} className="vote-title">
                        <div className="vote-header-container">
                            <div className="title-content">
                                <h2 className="title-header">{voting.name}</h2>
                                <p className="title-description">
                                    {voting.description}
                                </p>
                            </div>
                            <div className="tile-container">
                                <Tile
                                    text={
                                        voting.statusId == 0 ||
                                        voting.statusId == 1 ||
                                        voting.statusId == 3
                                            ? 'Zamknięte'
                                            : 'Otwarte'
                                    }
                                    color="Purple"
                                />
                            </div>
                        </div>
                        <div className="results-container">
                            <h2> Kandydaci</h2>
                            {voting.results?.map((result) => (
                                <Progress
                                    key={result.candidateNr}
                                    nameValue={result.name}
                                    value={result.percentageOfVotes}
                                    withResults={
                                        voting.statusId < 3 ? false : true
                                    }
                                    fullValue={1234554}
                                />
                            ))}
                        </div>
                        <div className="vote-button">
                            {voting.isVoted ||
                            voting.statusId == 0 ||
                            voting.statusId == 1 ||
                            voting.statusId == 3 ? (
                                <Tile
                                    text={
                                        voting.isVoted
                                            ? 'Głos Oddany'
                                            : voting.statusId == 0 ||
                                              voting.statusId == 1
                                            ? 'Głosowanie nierozpoczęte'
                                            : voting.statusId == 3
                                            ? 'Głosowanie zakończone'
                                            : ''
                                    }
                                    color={
                                        voting.statusId == 0 ||
                                        voting.statusId == 1
                                            ? 'Orange'
                                            : voting.statusId == 3
                                            ? 'Red'
                                            : voting.isVoted
                                            ? 'Green'
                                            : '#06847c'
                                    }
                                />
                            ) : (
                                <>
                                    <Button
                                        text="Przejdź do głosowania"
                                        link={PATHS.Vote + voting.id}
                                        onClick={() => handleSubmit(voting.id)}
                                        className="btn"
                                    />
                                </>
                            )}
                        </div>
                    </div>
                ) : session != null ? (
                    <SessionActive {...session} />
                ) : (
                    <>
                        <div className="vote-title">
                            <div className="vote-header-container">
                                <div className="title-content">
                                    <h2>Brak głosowań do wyświetlenia</h2>
                                    {user?.role == 'Manager' ||
                                    user?.role == 'Admin' ? (
                                        <p
                                            className="votingDescription"
                                            dangerouslySetInnerHTML={{
                                                __html: textOnPages.NoVotingsActive_ManagerOrAdmin,
                                            }}
                                        ></p>
                                    ) : (
                                        <p
                                            className="votingDescription"
                                            dangerouslySetInnerHTML={{
                                                __html: textOnPages.NoVotingsActive_NormalUser,
                                            }}
                                        ></p>
                                    )}
                                </div>
                            </div>
                            <div className="emptyList">
                                <img
                                    className="emptyListLogo"
                                    src={EmptyList}
                                ></img>
                            </div>
                            <div className="voting-button-userhome">
                                <>
                                    {!isLoading && (
                                        <>
                                            {user?.role == 'Manager' ? (
                                                <Button
                                                    text="Zarządzaj"
                                                    link={
                                                        PATHS.DisplayManagerVotingsList
                                                    }
                                                    className="btn changeVotingBtn"
                                                />
                                            ) : null}
                                            {user?.role == 'Admin' ? (
                                                <Button
                                                    text="Zarządzaj"
                                                    link={PATHS.Votes}
                                                    className="btn changeVotingBtn"
                                                />
                                            ) : null}
                                        </>
                                    )}
                                </>
                            </div>
                        </div>
                    </>
                )}
            </div>
            <div className="config-container">
                <div className="center-content">
                    <h2>Twoje dane</h2>
                    <div className="avatar-container">
                        <UserAvatar
                            name={user?.name + ' ' + user?.surname}
                            size="200"
                        ></UserAvatar>
                    </div>
                    <div className="info">
                        <p>
                            <span className="label">Imię:</span>
                            <span className="userValues">{user?.name}</span>
                        </p>
                        <p>
                            <span className="label">Nazwisko:</span>
                            <span className="userValue">{user?.surname}</span>
                        </p>
                        <p>
                            <span className="label">Typ:</span>
                            <span className="userValue">{user?.roleName}</span>
                        </p>
                        {user?.position != null && (
                            <p>
                                <span className="label">Stanowisko:</span>
                                <br />
                                <span className="positionValue">
                                    {user?.position}
                                </span>
                            </p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UserHome;
