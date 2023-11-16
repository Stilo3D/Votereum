import React, { useEffect, useState } from 'react';
import { ISessionData } from '../../../Models/responses/ISessionData';
import { PATHS } from '../../../utils/consts';
import Button from '../../../Components/Button/Button';
import { Box, ListItem, ListItemButton, ListItemText } from '@mui/material';
import { FixedSizeList } from 'react-window';
import { ISessionVotingsData } from '../../../Models/responses/ISessionVotingsData';
import useSessions from '../../../Hooks/useSessions';
import './NotStarted-Dashboard.css';

// eslint-disable-next-line no-unused-vars
const NotStartedDashboard = (session: ISessionData) => {
    const [sessionVotings, setSessionVotings] = useState<ISessionVotingsData[]>(
        []
    );
    const { getSessionVotings } = useSessions();
    useEffect(() => {
        const getSessionVotingsData = async () => {
            const response = await getSessionVotings(session.id);
            if (response.succeed) {
                const data = JSON.stringify(response.data);
                const votingData = JSON.parse(data);
                const votings: ISessionVotingsData[] = votingData.votings;
                setSessionVotings(votings);
            }
        };
        getSessionVotingsData();
    }, []);
    return (
        <div className="not-started-container">
            <div className="create-voting-container">
                <Button
                    text="Dodaj Głosowanie"
                    link={PATHS.CreateSessionVoting}
                    className="btn"
                />
            </div>
            <div className="session-votings-tile">
                <div className="votings-content">
                    <h2>Lista głosowań na posiedzeniu:</h2>
                    <div className="session-votings-data-container">
                        <Box
                            sx={{
                                width: '100%',
                                height: 400,
                                display: 'flex',
                                justifyContent: 'center',
                                bgcolor: 'background.paper',
                            }}
                        >
                            <FixedSizeList
                                height={400}
                                width={'100%'}
                                itemSize={70}
                                itemCount={sessionVotings.length}
                                overscanCount={5}
                            >
                                {({ index, style }) => (
                                    <ListItem
                                        style={style}
                                        key={index}
                                        // onClick={() =>
                                        //     // selectVoting(
                                        //     //     presidentialVotings[index]
                                        //     //         ?.id,
                                        //     //     2
                                        //     // )
                                        // }
                                        component="div"
                                        disablePadding
                                    >
                                        <ListItemButton>
                                            <ListItemText
                                                primary={
                                                    sessionVotings[index]
                                                        ?.order +
                                                    '. ' +
                                                    sessionVotings[index]?.name
                                                }
                                            />
                                        </ListItemButton>
                                    </ListItem>
                                )}
                            </FixedSizeList>
                        </Box>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default NotStartedDashboard;
