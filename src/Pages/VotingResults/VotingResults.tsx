import Button from '../../Components/Button/Button';
import './VotingResults.css';
import Progress from '../../Components/Progress/Progress';
import Tile from '../../Components/Tile/Tile';
import { useNavigate, useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import useVotings from '../../Hooks/useVotings';
import { IVotingResults } from '../../Models/responses/IVotingResults';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import { Divider } from '@mui/material';

const VotingResults = () => {
    const navigate = useNavigate();
    const [votingId, setVotingId] = useState<number>();
    const [voting, setVoting] = useState<IVotingResults>();
    const [bestScore, setBestScore] = useState<number | undefined>(0);
    const { getVotingResults } = useVotings();
    const params = useParams<{
        votingId: string;
    }>();

    useEffect(() => {
        const getVotingResultsFun = async () => {
            if (votingId !== undefined) {
                const response = await getVotingResults(votingId);
                if (response.succeed) {
                    const data = JSON.stringify(response.data);
                    const votingsData = JSON.parse(data);
                    const votingsWithResults: IVotingResults = votingsData;

                    setVoting(votingsWithResults);
                }
            }
        };
        if (params.votingId != undefined)
            setVotingId(parseInt(params.votingId));

        getVotingResultsFun();
    }, [votingId]);

    useEffect(() => {
        let maxVotesNumber = 0;
        voting?.results.map((votes) => {
            if (
                votes.votes != undefined &&
                bestScore !== undefined &&
                maxVotesNumber < votes?.votes
            )
                maxVotesNumber = votes?.votes;
        });
        setBestScore(maxVotesNumber);
    }, [voting]);

    return (
        <div className="container-wrapper">
            <div className="votes-container-results voting-result-container">
                <div className="vote-title-results">
                    <div className="vote-header-container">
                        <div className="title-content">
                            <h2>{voting?.name}</h2>
                        </div>
                        <div className="tile-container">
                            <Tile text={'Zakończone'} color="Purple" />
                        </div>
                    </div>
                    <div className="voting-results-container">
                        <div className="voting-results-bars">
                            {voting?.results?.map((result) => (
                                <Progress
                                    key={result.candidateNr}
                                    nameValue={result.name}
                                    value={result.percentageOfVotes}
                                />
                            ))}
                        </div>
                        <Divider className="voting-results-divider" />
                        <div className="voting-results-votes">
                            <div className="results-header">Liczba głosów:</div>
                            <div className="votings-elements">
                                {voting?.results?.map((result) => (
                                    <div
                                        key={result.candidateNr}
                                        className="voting-results-element-container"
                                    >
                                        <span className="voting-results-element">
                                            <b> {result.name}</b>:
                                        </span>
                                        <span className="voting-results-element">
                                            {result.votes}
                                            {result.percentageOfVotes > 50 && (
                                                <EmojiEventsIcon className="voting-result-emoji" />
                                            )}
                                        </span>
                                    </div>
                                ))}
                                <Button
                                    type="button"
                                    text="Wstecz"
                                    className="btn1 registerButton resultsButton"
                                    onClick={() => navigate(-1)}
                                    fontWeight={100}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default VotingResults;
