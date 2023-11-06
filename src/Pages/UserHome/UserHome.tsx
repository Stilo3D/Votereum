/* eslint-disable no-debugger */
import Button from '../../Components/Button/Button';
import { PATHS } from '../../utils/consts';
import './UserHome.css';
import { useEffect, useState } from 'react';
import { IVotingData } from '../../Models/responses/IVotingData';
import Tile from '../../Components/Tile/Tile';
import Progress from '../../Components/Progress/Progress';
import { useNavigate } from 'react-router';
import useStore from '../../Zustand/useStore';
import UserAvatar from '../../Components/Avatar/Avatar';
import useVotings from '../../Hooks/useVotings';
// import { IVoteResult } from '../../Models/responses/IVoteResult';

const UserHome = () => {
    const { getVotings } = useVotings();
    const navigate = useNavigate();
    // eslint-disable-next-line no-unused-vars
    const { setVote, user } = useStore();
    const [data, setData] = useState<IVotingData[]>([]);
    useEffect(() => {
        const getVotes = async () => {
            const response = await getVotings();
            if (response.succeed) {
                const data = JSON.stringify(response.data);
                const votesData = JSON.parse(data);
                const votes: IVotingData[] = votesData.votings;
                setData(votes);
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
                {data?.map((vote) => (
                    <div key={vote.id} className="vote-title">
                        <div className="vote-header-container">
                            <div className="title-content">
                                <h2>{vote.name}</h2>
                                <p>{vote.description}</p>
                            </div>
                            <div className="tile-container">
                                <Tile
                                    text={
                                        vote.statusId == 0 || vote.statusId == 2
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
                                    key={result.candidateNr}
                                    nameValue={result.name}
                                    value={result.votesPercetage}
                                />
                            ))}
                        </div>
                        <div className="voting-button">
                            {vote.isVoted ||
                            vote.statusId == 0 ||
                            vote.statusId == 2 ? (
                                <Tile
                                    text={
                                        vote.isVoted
                                            ? 'Głos Oddany'
                                            : vote.statusId == 2
                                            ? 'Głosowanie zakończone'
                                            : vote.statusId == 0
                                            ? 'Głosowanie nierozpoczęte'
                                            : ''
                                    }
                                    color={
                                        vote.statusId == 0 || vote.statusId == 2
                                            ? 'Red'
                                            : vote.isVoted
                                            ? 'Green'
                                            : '#06847c'
                                    }
                                />
                            ) : (
                                <Button
                                    text="Przejdź do głosowania"
                                    link={PATHS.Vote + vote.id}
                                    onClick={() => handleSubmit(vote.id)}
                                    className="btn"
                                />
                            )}
                        </div>
                    </div>
                ))}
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
