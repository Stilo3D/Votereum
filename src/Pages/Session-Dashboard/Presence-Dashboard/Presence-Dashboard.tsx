import React, { useEffect, useState } from 'react';
import { ISessionData } from '../../../Models/responses/ISessionData';
import { Box, ListItem, ListItemButton, ListItemText } from '@mui/material';
import { FixedSizeList } from 'react-window';
import { useNavigate } from 'react-router-dom';
import useSessions from '../../../Hooks/useSessions';
import { IPresentEnvoysListData } from '../../../Models/responses/IPresentEnvoysListData';
import './Presence-Dashboard.css';
import Button from '../../../Components/Button/Button';
import { useQuery } from 'react-query';
import { KEYS } from '../../../utils/consts';
import { IPresenceData } from '../../../Models/responses/IPresenceData';

const PresenceDashboard = (session: ISessionData) => {
    const navigate = useNavigate();
    const [envoysList, setEnvoysList] = useState<IPresentEnvoysListData[]>([]);
    const [presentEnvoysNumber, setPresentEnvoysNumber] = useState(0);
    const [isQuorum, setIsQuorum] = useState(false);
    const { getPresentEnvoysList, setSessionStatus } = useSessions();
    const { data: presenceData } = useQuery<IPresenceData>(
        KEYS.PresenceDashboard,
        async () => await getPresentEnvoysList(session.id),
        {
            refetchInterval: 1000,
        }
    );

    useEffect(() => {
        if (presenceData !== undefined) {
            setEnvoysList(presenceData.envoys);
            setPresentEnvoysNumber(presenceData.numberOfPresent);
            setIsQuorum(presenceData.isQuorum);
        }
    }, [presenceData]);

    const changeStatusClick = async () => {
        const result = window.confirm(
            'Czy na pewno chcesz chcesz rozpocząć posiedzenie sejmu?'
        );
        if (result) {
            const response = await setSessionStatus(session.id, null);
            if (response.succeed) navigate(0);
        }
    };

    return (
        <div className="presence-list-container">
            <div className="list-tile">
                <div className="list-content">
                    <h2>Posłowie, którzy potwierdzili obecność:</h2>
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
                                itemCount={envoysList.length}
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
                                                    envoysList[index]?.name +
                                                    ' ' +
                                                    envoysList[index]?.surname +
                                                    ' |  Identyfikator: ' +
                                                    envoysList[index]?.id
                                                }
                                            />
                                        </ListItemButton>
                                    </ListItem>
                                )}
                            </FixedSizeList>
                        </Box>
                    </div>
                    <h2
                        className={
                            isQuorum
                                ? 'numberEnvoys green-text'
                                : 'numberEnvoys red-text'
                        }
                    >
                        Ilość obecnych posłów {presentEnvoysNumber}/460
                    </h2>
                    <div className="button-session-submit">
                        <Button
                            type="button"
                            text="Rozpocznij posiedzenie"
                            onClick={() => changeStatusClick()}
                            className="btn"
                            disabled={!isQuorum}
                        ></Button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PresenceDashboard;
