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

const UserHome = () => {
    const { getActiveVoting } = useVotings();
    const { data: voting, isLoading } = useQuery<IVotingData>(
        KEYS.ActiveVoting,
        () => getActiveVoting()
    );
    const navigate = useNavigate();
    const { setVote, user } = useStore();

    const handleSubmit = (id: number) => {
        if (voting != undefined) setVote(voting);
        navigate(PATHS.Vote + id);
    };

    return (
        <div className="container-wrapper">
            <div className="votes-container">
                {voting ? (
                    <div key={voting.id} className="vote-title">
                        <div className="vote-header-container">
                            <div className="title-content">
                                <h2>{voting.name}</h2>
                                <p>{voting.description}</p>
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
                            {voting.results?.map((result) => (
                                <Progress
                                    key={result.candidateNr}
                                    nameValue={result.name}
                                    value={result.percentageOfVotes}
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
                                            : voting.statusId == 3
                                            ? 'Głosowanie zakończone'
                                            : voting.statusId == 0 ||
                                              voting.statusId == 1
                                            ? 'Głosowanie nierozpoczęte'
                                            : ''
                                    }
                                    color={
                                        voting.statusId == 0 ||
                                        voting.statusId == 2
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
                            <div className="voting-button">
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
                    <h2>Twoje Dane</h2>
                    <UserAvatar
                        name={user?.name + ' ' + user?.surname}
                        size="150"
                    ></UserAvatar>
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
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UserHome;
