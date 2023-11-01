/* eslint-disable no-debugger */
import Button from '../../Components/Button/Button';
import { PATHS } from '../../utils/consts';
import './UserHome.css';
import useData from '../../Hooks/useData';
import { useEffect, useState } from 'react';
import { IVotesData } from '../../Models/responses/IVotesData';
import Tile from '../../Components/Tile/Tile';
import Progress from '../../Components/Progress/Progress';
import { useNavigate } from 'react-router';
import useStore from '../../Zustand/useStore';
import UserAvatar from '../../Components/Avatar/Avatar';
import EmptyList from '../../Assets/EmptyList.png';

const UserHome = () => {
    const { getVotesData } = useData();
    const navigate = useNavigate();
    // eslint-disable-next-line no-unused-vars
    const { setVote, user } = useStore();
    const [data, setData] = useState<IVotesData[]>([]);
    const [activeVotingExists, setActiveVotingExists] = useState(false);
    useEffect(() => {
        const getVotes = async () => {
            const response = await getVotesData();
            if (response.succeed) {
                setActiveVotingExists(true);
                const data = JSON.stringify(response.data);
                const votesData = JSON.parse(data);
                const votes: IVotesData[] = votesData.votes;
                setData(votes);
            } else {
                setActiveVotingExists(false);
            }
        };
        getVotes();
    }, []);

    const handleSubmit = (id: number) => {
        const vote = data.find((element) => element.id === id);
        if (vote != undefined) {
            setVote(vote);
        }
        navigate(PATHS.Vote + id);
    };
    return (
        <div className="container-wrapper">
            <div className="votes-container">
                {activeVotingExists ? (
                    data?.map((vote) => (
                        <div key={vote.id} className="vote-title">
                            <div className="vote-header-container">
                                <div className="title-content">
                                    <h2>{vote.name}</h2>
                                    <p>{vote.description}</p>
                                </div>
                                <div className="tile-container">
                                    <Tile
                                        text={
                                            vote.statusNr == 0 ||
                                            vote.statusNr == 2
                                                ? 'Zamknięte'
                                                : 'Otwarte'
                                        }
                                        color="Purple"
                                    />
                                </div>
                            </div>
                            <div className="results-container">
                                {vote.results?.map((result) => (
                                    <Progress
                                        key={vote.id}
                                        nameValue={result.name}
                                        value={result.votesPercetage}
                                    />
                                ))}
                            </div>
                            <div className="voting-button">
                                {vote.isVoted ||
                                vote.statusNr == 0 ||
                                vote.statusNr == 2 ? (
                                    <Tile
                                        text={
                                            vote.isVoted
                                                ? 'Głos Oddany'
                                                : vote.statusNr == 2
                                                ? 'Głosowanie zakończone'
                                                : vote.statusNr == 0
                                                ? 'Głosowanie nierozpoczęte'
                                                : ''
                                        }
                                        color={
                                            vote.statusNr == 0 ||
                                            vote.statusNr == 2
                                                ? 'Red'
                                                : vote.isVoted
                                                ? 'Green'
                                                : '#06847c'
                                        }
                                    />
                                ) : (
                                    <>
                                        <Button
                                            text="Edytuj"
                                            link={PATHS.AddCandidates + vote.id}
                                            onClick={() =>
                                                handleSubmit(vote.id)
                                            }
                                            className="btn changeVotingBtn"
                                        />
                                        <Button
                                            text="Przejdź do głosowania"
                                            link={PATHS.Vote + vote.id}
                                            onClick={() =>
                                                handleSubmit(vote.id)
                                            }
                                            className="btn"
                                        />
                                    </>
                                )}
                            </div>
                        </div>
                    ))
                ) : (
                    <>
                        <div className="vote-title">
                            <div className="vote-header-container">
                                <div className="title-content">
                                    <h2>Brak głosowań do wyświetlenia</h2>
                                    <p className="votingDescription">
                                        Obecnie nie ma żadnych aktywnych
                                        głosowań. Kliknij <b> Zarządzaj </b> aby
                                        edytować przypisane do Ciebie
                                        głosowania.
                                    </p>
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
                                    <Button
                                        text="Zarządzaj"
                                        link={
                                            PATHS.DisplayPresidentialVotingsList
                                        }
                                        className="btn changeVotingBtn"
                                    />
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
