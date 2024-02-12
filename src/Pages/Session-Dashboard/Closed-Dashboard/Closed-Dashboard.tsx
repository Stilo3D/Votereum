import { Box, ListItem, ListItemButton, ListItemText } from '@mui/material';
import React from 'react';
import { FixedSizeList } from 'react-window';
import useSessions from '../../../Hooks/useSessions';
import { useQuery } from 'react-query';
import { ISessionVotingsData } from '../../../Models/responses/ISessionVotingsData';
import { ISessionData } from '../../../Models/responses/ISessionData';
import { KEYS } from '../../../utils/consts';
import './Closed-Dashboard.css';
import Button from '../../../Components/Button/Button';

const ClosedDashboard = (session: ISessionData) => {
    const { getSessionVotings } = useSessions();
    const { data: sessionVotings } = useQuery<ISessionVotingsData[]>({
        queryKey: KEYS.SessionVotings,
        queryFn: () => getSessionVotings(session.id),
    });
    const { getPDF } = useSessions();
    return (
        <div className="session-votings-tile-closed">
            {/* <div className="button-closed-votings-cotainer">
                <Button
                    type="button"
                    text="Pobierz raport całościowy"
                    onClick={() => console.log('Pobierz raport calosciowy')}
                    className="btn voting-all-raports-button"
                ></Button>
            </div> */}
            <div className="votings-content">
                <h2 className="closed-header">
                    Głosowania które odbyły się na posiedzeniu
                </h2>
                <div className="session-votings-data-container-closed">
                    <Box
                        sx={{
                            width: '100%',
                            height: 400,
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
                                itemCount={sessionVotings.length}
                                overscanCount={5}
                            >
                                {({ index, style }) => (
                                    <ListItem
                                        style={style}
                                        key={index}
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
                                            {sessionVotings[index]?.statusId ==
                                                2 && (
                                                <Button
                                                    type="button"
                                                    text="Pobierz raport"
                                                    onClick={() =>
                                                        getPDF(
                                                            sessionVotings[
                                                                index
                                                            ]?.id
                                                        )
                                                    }
                                                    className="btn voting-raport-button"
                                                ></Button>
                                            )}
                                        </ListItemButton>
                                    </ListItem>
                                )}
                            </FixedSizeList>
                        )}
                    </Box>
                </div>
            </div>
        </div>
    );
};

export default ClosedDashboard;
