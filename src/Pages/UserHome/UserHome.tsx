/* eslint-disable no-debugger */
import Button from '../../Components/Button/Button';
import { PATHS } from '../../utils/consts';
import Profile from '../../Assets/Profile.png';
import './UserHome.css';
import useData from '../../Hooks/useData';
import { useEffect, useState } from 'react';
import { IVotesData } from '../../Models/responses/IVotesData';
import Tile from '../../Components/Tile/Tile';
import Progress from '../../Components/Progress/Progress';
import { useNavigate } from 'react-router';
import useVoteStore from '../../Zustand/useStore';
import { IVoteResult } from '../../Models/responses/IVoteResult';

const UserHome = () => {
    const { getVotesData, getVoteResultsData } = useData();
    const navigate = useNavigate();
    const { setVote } = useVoteStore();
    const [data, setData] = useState<IVotesData[]>([]);
    //const [voteResults, setVoteResults] = useState<IVoteResult[]>();
    const resultsDictionary: Record<number, IVoteResult[]> = {};
    useEffect(() => {
        const getVotes = async () => {
            const response = await getVotesData();
            if (response.succeed) {
                const data = JSON.stringify(response.data);
                const votesData = JSON.parse(data);
                const votes: IVotesData[] = votesData.votes;
                setData(votes);

                const resultsPromises = votes.map(async (vote) => {
                    const resultsResponse = await getVoteResultsData(vote.id);
                    if (resultsResponse.succeed) {
                        // Tutaj możesz przetwarzać wyniki, np. utworzyć nowy obiekt zawierający zarówno dane głosowania, jak i wyniki
                        const resultsData = JSON.parse(
                            JSON.stringify(resultsResponse.data)
                        );
                        const results: IVoteResult[] = resultsData.results;
                        //debugger;
                        resultsDictionary[vote.id] = results;
                    }
                });
                await Promise.all(resultsPromises);
                resultsDictionary[1].map((a) => {
                    console.log(a.name);
                });
            }
        };
        // const getVoteResults = async (id: number) => {
        //     const response = await getVoteResultsData(id);
        //     if (response.succeed) {
        //         const data = JSON.stringify(response.data);
        //         const votesData = JSON.parse(data);
        //         const votes: IVotesData[] = votesData.votes;
        //         setData(votes);
        //     }
        // };
        getVotes();
    }, []);

    const handleSubmit = (id: number) => {
        // Tutaj możesz zaktualizować stan za pomocą setVote
        const vote = data.find((element) => element.id === id);
        if (vote != undefined) {
            setVote(vote);
        }

        // A następnie przekierować użytkownika do innej ścieżki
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
                                        vote.isExpire || !vote.isStarted
                                            ? 'Zamknięte'
                                            : 'Otwarte'
                                    }
                                    color="Purple"
                                />
                            </div>
                        </div>
                        <div className="results-container">
                            {resultsDictionary &&
                            Object.keys(resultsDictionary).length > 0 ? (
                                resultsDictionary[vote.id].map((result) => (
                                    <Progress
                                        key={vote.id}
                                        nameValue={result.name}
                                        value={result.percentValue}
                                    />
                                ))
                            ) : (
                                <span></span>
                            )}
                            {/* <Progress nameValue="TUSK Donald" value={50.5} />
                            <Progress nameValue="HOŁOWNIA Szymon" value={48} />
                            <Progress nameValue="DUDA Andrzej" value={2} /> */}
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
