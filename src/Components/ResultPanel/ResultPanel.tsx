import { useEffect, useState } from 'react';
import { IActiveSessionVotingData } from '../../Models/responses/IActiveSessionVotingData';
import Progress from '../Progress/Progress';
import './ResultPanel.css';

const ResultPanel = (voting: IActiveSessionVotingData) => {
    const [sumOfVotes, setSumOfVotes] = useState(0);

    useEffect(() => {
        if (
            voting.abstainVotesNumber != undefined &&
            voting.forVotesNumber != undefined &&
            voting.againstVotesNumber != undefined
        )
            setSumOfVotes(
                voting.abstainVotesNumber +
                    voting.againstVotesNumber +
                    voting.forVotesNumber
            );
    }, [voting]);

    return (
        <div>
            <div className="vote-container">
                <h1 className="vote-header">{voting?.name}</h1>
                <h2 className="vote-description">{voting?.description}</h2>
                <div className="candidates-container">
                    <div className="option-result">
                        <Progress
                            key={1}
                            nameValue={'ZA'}
                            value={
                                voting.forVotesNumber
                                    ? (voting.forVotesNumber / sumOfVotes) * 100
                                    : 0
                            }
                            asPercents={false}
                            realValue={voting.forVotesNumber}
                        />
                        <Progress
                            key={2}
                            nameValue={'PRZECIW'}
                            value={
                                voting.againstVotesNumber
                                    ? (voting.againstVotesNumber / sumOfVotes) *
                                      100
                                    : 0
                            }
                            asPercents={false}
                            realValue={voting.againstVotesNumber}
                        />
                        <Progress
                            key={3}
                            nameValue={'WSTRZYMAŁO SIĘ'}
                            value={
                                voting.abstainVotesNumber
                                    ? (voting.abstainVotesNumber / sumOfVotes) *
                                      100
                                    : 0
                            }
                            asPercents={false}
                            realValue={voting.abstainVotesNumber}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ResultPanel;
