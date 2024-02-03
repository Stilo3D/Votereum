import React, { useEffect, useState } from 'react';
import { ISessionData } from '../../../Models/responses/ISessionData';
import './Active.css';
import useSessions from '../../../Hooks/useSessions';
import { Box, ListItem, ListItemText } from '@mui/material';
import { FixedSizeList } from 'react-window';
import ResultPanel from '../../../Components/ResultPanel/ResultPanel';
import VotePanel from '../../../Components/VotePanel/VotePanel';
import { IActiveSessionVotingsData } from '../../../Models/responses/IActiveSessionVotingsData';
import { IScheduleData } from '../../../Models/responses/IScheduleData';
import { useQuery } from 'react-query';
import { IActiveSessionVotingData } from '../../../Models/responses/IActiveSessionVotingData';
import { KEYS } from '../../../utils/consts';
import ListVotingPanel from '../../../Components/ListVotingPanel/ListVotingPanel';
import ListResultPanel from '../../../Components/ListResultPanel/ListResultPanel';

// eslint-disable-next-line no-unused-vars
const Active = (session: ISessionData) => {
    const { getActiveSessionVotings, getSchedule } = useSessions();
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
            refetchInterval: 1000 * 60,
        }
    );
    useEffect(() => {
        if (sessionVotingsData !== undefined) {
            setSessionVotings(sessionVotingsData.votings);
            setActiveVoting(sessionVotingsData.activeVoting);
            setLastVoting(sessionVotingsData.lastVoting);
        }
    }, [sessionVotingsData]);

    return (
        <div className="not-started-container">
            {schedules !== undefined && (
                <>
                    <div className="full-active-dashboard">
                        <div className="session-schedule-tile-envoy">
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
                                                    key={index}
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
                        <div className="center-tile-envoy">
                            {activeVoting != null && (
                                <div className="voting-panel">
                                    {activeVoting.typeId != 4 ? (
                                        <VotePanel {...activeVoting} />
                                    ) : (
                                        <ListVotingPanel {...activeVoting} />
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
                        <div className="session-votings-tile-envoy">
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
                </>
            )}
        </div>
    );
};

export default Active;
