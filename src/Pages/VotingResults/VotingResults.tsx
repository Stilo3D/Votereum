/* eslint-disable no-unused-vars */
/* eslint-disable @typescript-eslint/no-unused-vars */
import Button from '../../Components/Button/Button';
import { LoginState } from '../../Models/LoginState';
import './VotingResults.css';
import useAuth from '../../Hooks/useAuth';
import { PATHS } from '../../utils/consts';
import * as React from 'react';
import Progress from '../../Components/Progress/Progress';
import Tile from '../../Components/Tile/Tile';
import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import useVotings from '../../Hooks/useVotings';

const VotingResults = () => {
    const [votingId, setVotingId] = useState<number>();
    const { getVotingResults } = useVotings();
    const params = useParams<{
        votingProcedureId: string;
    }>();

    useEffect(() => {
        const getVotingResultsFun = async () => {
            if (votingId !== undefined) {
                const response = await getVotingResults(votingId);
                if (response.succeed) {
                    const data = JSON.stringify(response.data);
                    const votingsData = JSON.parse(data);
                    const voting: IVotingData = votingsData;

                    setVoting(voting);
                    setInitialValues({
                        Title: voting?.name,
                        Description: voting?.description,
                        EndDate: voting?.endDate,
                        StartDate: voting?.startDate,
                    });
                    voting?.hasOwnProperty('startDate')
                        ? setStartDate(new Date(voting?.startDate))
                        : null;
                    voting?.hasOwnProperty('endDate')
                        ? setEndDate(new Date(voting?.endDate))
                        : null;

                    if (voting?.endDate && voting?.startDate)
                        voting?.statusId == 1
                            ? setOpenable(true)
                            : voting?.statusId == 2
                            ? setClosable(true)
                            : voting?.statusId == 3
                            ? setFieldsDisabled(true)
                            : null;
                }
            }
        };
        if (params.votingProcedureId != undefined)
            setVotingId(parseInt(params.votingProcedureId));

        getVotingResultsFun();
    }, [votingId]);

    return (
        <div className="container-wrapper">
            {/* <div className="votes-container">
                {1 == 1 ? (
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
                                            vote.statusId == 0 ||
                                            vote.statusId == 2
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
                                            vote.statusId == 0 ||
                                            vote.statusId == 2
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
                                            onClick={() => 'da'}
                                            className="btn changeVotingBtn"
                                        />
                                    </>
                                )}
                            </div>
                        </div>
                    ))
                ) : (
                    <></>
                )}
            </div> */}
        </div>
    );
};

export default VotingResults;
