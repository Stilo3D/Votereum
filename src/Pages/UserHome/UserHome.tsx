import Button from '../../Components/Button/Button';
import { PATHS } from '../../utils/consts';
import Profile from '../../Assets/Profile.png';
import './UserHome.css';
import useData from '../../Hooks/useData';
import { useEffect, useState } from 'react';
import { IVotesData } from '../../Models/responses/IVotesData';
import Tile from '../../Components/Tile/Tile';
import Progress from '../../Components/Progress/Progress';

const UserHome = () => {
    const { getVotesData } = useData();
    const [data, setData] = useState<IVotesData[]>([]);
    useEffect(() => {
        const getVotes = async () => {
            const response = await getVotesData();
            if (response.succeed) {
                const data = JSON.stringify(response.data);
                const votesData = JSON.parse(data);
                const votes: IVotesData[] = votesData.votes;
                setData(votes);
                console.log(votes);
            }
        };
        getVotes();
    }, []);
    return (
        <div className="container-wrapper">
            <div className="votes-container">
                {data?.map((vote) => (
                    <div key={vote.id} className="vote-title">
                        <div className="vote-header">
                            <div className="title-content">
                                <h2>{vote.name}</h2>
                                <p>{vote.description}</p>
                            </div>
                            <div className="tile-container">
                                <Tile
                                    text={
                                        vote.isExpire || !vote.isStarted
                                            ? 'Zamknięte'
                                            : 'Otwarte'
                                    }
                                    color={
                                        vote.isExpire || !vote.isStarted
                                            ? 'Red'
                                            : 'Green'
                                    }
                                />
                            </div>
                        </div>
                        <div className="results-container">
                            <Progress nameValue="TUSK Donald" value={50} />
                            <Progress nameValue="HOŁOWNIA Szymon" value={48} />
                            <Progress nameValue="DUDA Andrzej" value={2} />
                        </div>
                        <div className="voting-button">
                            {vote.isVoted ||
                            vote.isExpire ||
                            !vote.isStarted ? (
                                <Tile
                                    text={
                                        vote.isVoted
                                            ? 'Głos Oddany'
                                            : vote.isExpire
                                            ? 'Głosowanie zakończone'
                                            : !vote.isStarted
                                            ? 'Głosowanie nierozpoczęte'
                                            : ''
                                    }
                                    color={
                                        vote.isExpire || !vote.isStarted
                                            ? 'Red'
                                            : vote.isVoted
                                            ? 'Green'
                                            : '#06847c'
                                    }
                                />
                            ) : (
                                <Button
                                    text="Przejdź do głosowania"
                                    //link={PATHS.Account}
                                    className="btn"
                                />
                            )}
                        </div>
                    </div>
                ))}
            </div>
            <div className="config-container">
                <div className="center-content">
                    <img className="Profile" src={Profile} alt="Profile" />
                    <div className="info">
                        <p>
                            Przejdź do ustawień konta, aby skonfigurować swoje
                            dane
                        </p>
                    </div>
                    <div className="button">
                        <Button
                            text="Konfiguruj"
                            link={PATHS.Account}
                            className="btn"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UserHome;
