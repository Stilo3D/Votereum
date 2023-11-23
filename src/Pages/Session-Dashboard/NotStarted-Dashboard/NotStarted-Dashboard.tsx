import React, { useEffect, useState } from 'react';
import { ISessionData } from '../../../Models/responses/ISessionData';
import { PATHS } from '../../../utils/consts';
import Button from '../../../Components/Button/Button';
import { Box, ListItem, ListItemButton, ListItemText } from '@mui/material';
import { FixedSizeList } from 'react-window';
import { ISessionVotingsData } from '../../../Models/responses/ISessionVotingsData';
import useSessions from '../../../Hooks/useSessions';
import './NotStarted-Dashboard.css';
import { useNavigate } from 'react-router-dom';

// eslint-disable-next-line no-unused-vars
const NotStartedDashboard = (session: ISessionData) => {
    const navigate = useNavigate();
    const [sessionVotings, setSessionVotings] = useState<ISessionVotingsData[]>(
        []
    );
    const { getSessionVotings, setSessionStatus } = useSessions();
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

    const selectVoting = async (id: number) => {
        const vote = sessionVotings.find((element) => element.id === id);
        if (vote != undefined) {
            // setVote(vote);
        }
        navigate(PATHS.EditParliamentVoting + session.id + '/' + id);
    };
    const changeStatusClick = async () => {
        const result = window.confirm(
            'Czy na pewno chcesz chcesz rozpocząć posiedzenie sejmu?'
        );
        if (result) {
            const response = await setSessionStatus(session.id, null);
            if (response.succeed) {
                navigate(0);
            }
        }
    };
    return (
        <div className="not-started-container">
            <div className="creating-button-container">
                <div className="create-schedule-point-container">
                    <Button
                        text="Dodaj punkt harmonogramu"
                        // link={PATHS.AddParliamentVoting + session.id}
                        className="btn"
                    />
                </div>
                <div className="create-session-voting-container">
                    <Button
                        text="Dodaj Głosowanie"
                        link={PATHS.AddParliamentVoting + session.id}
                        className="btn"
                    />
                </div>
            </div>
            <div className="full-notstarted-dashboard">
                <div className="session-schedule-tile">
                    <div className="votings-content">
                        <h2>Harmonogram obrad:</h2>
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
                                {/* <FixedSizeList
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
                                            //     selectVoting(
                                            //         sessionVotings[index]?.id
                                            //     )
                                            // }
                                            component="div"
                                            disablePadding
                                        >
                                            <ListItemButton>
                                                <ListItemText
                                                // primary={
                                                //     sessionVotings[index]
                                                //         ?.order +
                                                //     '. ' +
                                                //     sessionVotings[index]?.name
                                                // }
                                                />
                                            </ListItemButton>
                                        </ListItem>
                                    )}
                                </FixedSizeList> */}
                            </Box>
                        </div>
                    </div>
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
                                            onClick={() =>
                                                selectVoting(
                                                    sessionVotings[index]?.id
                                                )
                                            }
                                            component="div"
                                            disablePadding
                                        >
                                            <ListItemButton>
                                                <ListItemText
                                                    primary={
                                                        sessionVotings[index]
                                                            ?.order +
                                                        '. ' +
                                                        sessionVotings[index]
                                                            ?.name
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
            <div className="button-session-submit">
                <Button
                    type="button"
                    text="Zatwierdź posiedzenie"
                    onClick={() => changeStatusClick()}
                    className="btn"
                ></Button>
            </div>
        </div>
    );
};

export default NotStartedDashboard;
