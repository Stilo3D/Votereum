import { useEffect, useState } from 'react';
import { IActiveSessionVotingData } from '../../Models/responses/IActiveSessionVotingData';
import Progress from '../Progress/Progress';

const ListResultPanel = (voting: IActiveSessionVotingData) => {
    const [optionVotes, setOptionVotes] = useState<number[]>([]);
    const [votesNumber, setVotesNumber] = useState<number>(0);

    useEffect(() => {
        setVotesNumber(0);
        if (voting.listVotingResults != undefined) {
            const results = voting?.listVotingResults?.map((val) => val.votes);
            setOptionVotes(results);
            let votesNumberVar = 0;
            for (const num of results) votesNumberVar += num;
            setVotesNumber(votesNumberVar);
        }
    }, []);

    return (
        <div>
            <div className="vote-container">
                <h1 className="vote-header">{voting?.name}</h1>
                <h2 className="vote-description">{voting?.description}</h2>
                <div className="candidates-container">
                    <div className="option-result">
                        {voting?.listOptions?.map((option, index) => (
                            <div
                                key={index}
                                // eslint-disable-next-line no-console
                                onClick={() => console.log(votesNumber)}
                            >
                                <Progress
                                    nameValue={option}
                                    value={
                                        (optionVotes[index] / votesNumber) * 100
                                    }
                                    asPercents={false}
                                    realValue={optionVotes[index]}
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ListResultPanel;
