import React, { useEffect, useState } from 'react';
import { ISessionData } from '../../../Models/responses/ISessionData';
import { KEYS } from '../../../utils/consts';
import { Box, ListItem, ListItemText } from '@mui/material';
import { FixedSizeList } from 'react-window';
import useSessions from '../../../Hooks/useSessions';
import './Active-Dashboard.css';
import { IScheduleData } from '../../../Models/responses/IScheduleData';
import { useQuery } from 'react-query';
import { IActiveSessionVotingsData } from '../../../Models/responses/IActiveSessionVotingsData';
import { IActiveSessionVotingData } from '../../../Models/responses/IActiveSessionVotingData';
import VotePanel from '../../../Components/VotePanel/VotePanel';
import ResultPanel from '../../../Components/ResultPanel/ResultPanel';
import Button from '../../../Components/Button/Button';
import ListVotingPanel from '../../../Components/ListVotingPanel/ListVotingPanel';
import ListResultPanel from '../../../Components/ListResultPanel/ListResultPanel';
import { useNavigate } from 'react-router-dom';

const ActiveDashboard = (session: ISessionData) => {
    const {
        getActiveSessionVotings,
        getSchedule,
        setSessionStatus,
        setSessionVotingStatus,
    } = useSessions();
    const navigate = useNavigate();
    const [envoysNumber, setEnvoysNumber] = useState(0);
    const [envoysNumberVotes, setEnvoysNumberVotes] = useState(0);
    const [sessionVotings, setSessionVotings] =
        useState<IActiveSessionVotingData[]>();
    const [activeVoting, setActiveVoting] =
        useState<IActiveSessionVotingData>();
    const [lastVoting, setLastVoting] = useState<IActiveSessionVotingData>();

    const { data: schedules } = useQuery<IScheduleData[]>(
        KEYS.SessionSchedule,
        () => getSchedule(session.id)
    );
    const { data: sessionVotingsData } = useQuery<IActiveSessionVotingsData>(
        KEYS.SessionVotings,
        async () => await getActiveSessionVotings(session.id),
        {
            refetchInterval: 1000,
        }
    );
    const fetchData = () => {
        if (sessionVotingsData !== undefined) {
            setSessionVotings(sessionVotingsData.votings);
            setEnvoysNumber(sessionVotingsData.presentEnvoysNumber);
            setActiveVoting(sessionVotingsData.activeVoting);
            setLastVoting(sessionVotingsData.lastVoting);
            setEnvoysNumberVotes(
                sessionVotingsData.activeVoting !== undefined
                    ? sessionVotingsData.activeVoting.votesNumber
                    : 0
            );
        }
    };

    useEffect(() => {
        fetchData();
    }, [sessionVotingsData]);

    const changeStatusClick = async (statusId: number) => {
        const result = window.confirm(
            'Czy na pewno chcesz chcesz zawiesić posiedzenie sejmu?'
        );
        if (result) {
            const response = await setSessionStatus(session.id, statusId);
            if (response.succeed) navigate(0);
        }
    };

    const changeVotingStatusClick = async (
        votingId: number,
        statusId: number
    ) => {
        const result = window.confirm(
            'Czy na pewno chcesz chcesz rozpocząć głosowanie?'
        );
        if (result) {
            const response = await setSessionVotingStatus(votingId, statusId);
            if (response.succeed) fetchData();
        }
    };

    return (
        <div className="not-started-container">
            {schedules !== undefined && (
                <>
                    <div className="full-active-dashboard">
                        <div className="session-schedule-tile">
                            <div className="content">
                                <h2>Harmonogram obrad:</h2>
                                <div className="session-schedule-data-container">
                                    <Box
                                        sx={{
                                            width: '100%',
                                            height: 600,
                                            display: 'flex',
                                            justifyContent: 'center',
                                            bgcolor: 'background.paper',
                                        }}
                                    >
                                        <FixedSizeList
                                            height={400}
                                            width={'100%'}
                                            itemSize={70}
                                            itemCount={schedules.length}
                                            overscanCount={5}
                                        >
                                            {({ index, style }) => (
                                                <ListItem
                                                    style={style}
                                                    key={`Shedule${index}`}
                                                    component="div"
                                                    disablePadding
                                                >
                                                    <ListItem>
                                                        <ListItemText
                                                            primary={
                                                                schedules[index]
                                                                    ?.order +
                                                                '. ' +
                                                                schedules[index]
                                                                    ?.content
                                                            }
                                                        />
                                                    </ListItem>
                                                </ListItem>
                                            )}
                                        </FixedSizeList>
                                    </Box>
                                </div>
                            </div>
                        </div>
                        <div className="center-tile">
                            <h2 className="envoys-number-header">
                                Ilość obecnych posłów {envoysNumber}/460
                            </h2>
                            {activeVoting != null && (
                                <div className="voting-panel">
                                    {activeVoting.typeId != 4 ? (
                                        <VotePanel {...activeVoting} />
                                    ) : (
                                        <ListVotingPanel {...activeVoting} />
                                    )}
                                    {activeVoting !== undefined && (
                                        <h2 className="votes-number-header">
                                            Liczba posłów którzy oddali głos:{' '}
                                            {envoysNumberVotes}/{envoysNumber}
                                        </h2>
                                    )}
                                </div>
                            )}
                            {lastVoting != null && activeVoting == null && (
                                <div className="result-panel">
                                    {lastVoting.typeId != 4 ? (
                                        <ResultPanel {...lastVoting} />
                                    ) : (
                                        <ListResultPanel {...lastVoting} />
                                    )}
                                </div>
                            )}
                        </div>
                        <div className="session-votings-tile">
                            <div className="content">
                                <h2>Głosowania:</h2>
                                <div className="session-votings-data-container">
                                    <Box
                                        sx={{
                                            width: '100%',
                                            height: 600,
                                            display: 'flex',
                                            justifyContent: 'center',
                                            bgcolor: 'background.paper',
                                        }}
                                    >
                                        {sessionVotings !== undefined && (
                                            <FixedSizeList
                                                height={400}
                                                width={'100%'}
                                                itemSize={70}
                                                itemCount={
                                                    sessionVotings?.length
                                                }
                                                overscanCount={5}
                                            >
                                                {({ index, style }) => (
                                                    <ListItem
                                                        style={style}
                                                        key={index}
                                                        component="div"
                                                        disablePadding
                                                    >
                                                        <ListItem>
                                                            <ListItemText
                                                                primary={
                                                                    sessionVotings[
                                                                        index
                                                                    ]?.order +
                                                                    '. ' +
                                                                    sessionVotings[
                                                                        index
                                                                    ]?.name
                                                                }
                                                            />
                                                            {sessionVotings[
                                                                index
                                                            ]?.isActive ? (
                                                                <Button
                                                                    text="Zakończ głosowanie"
                                                                    color="red"
                                                                    className="btn1"
                                                                    onClick={() =>
                                                                        changeVotingStatusClick(
                                                                            sessionVotings[
                                                                                index
                                                                            ]
                                                                                ?.id,
                                                                            2
                                                                        )
                                                                    }
                                                                    fontWeight={
                                                                        100
                                                                    }
                                                                />
                                                            ) : (
                                                                sessionVotings[
                                                                    index
                                                                ]?.isNext ==
                                                                    true && (
                                                                    <Button
                                                                        type="button"
                                                                        text="Rozpocznij głosowanie"
                                                                        onClick={() =>
                                                                            changeVotingStatusClick(
                                                                                sessionVotings[
                                                                                    index
                                                                                ]
                                                                                    ?.id,
                                                                                1
                                                                            )
                                                                        }
                                                                        className="btn voting-button"
                                                                    ></Button>
                                                                )
                                                            )}
                                                        </ListItem>
                                                    </ListItem>
                                                )}
                                            </FixedSizeList>
                                        )}
                                    </Box>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="button-session-submit">
                        <Button
                            type="button"
                            text="Zawieś posiedzenie"
                            onClick={() => changeStatusClick(4)}
                            className="btn"
                        ></Button>
                        <Button
                            type="button"
                            text="Zakończ posiedzenie"
                            onClick={() => changeStatusClick(5)}
                            className="btn"
                            color="red"
                        ></Button>
                    </div>
                </>
            )}
        </div>
    );
};

export default ActiveDashboard;
