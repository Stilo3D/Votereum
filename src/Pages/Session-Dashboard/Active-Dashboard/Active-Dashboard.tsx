// eslint-disable-next-line no-unused-vars
import React, { useEffect, useState } from 'react';
import { ISessionData } from '../../../Models/responses/ISessionData';
// eslint-disable-next-line no-unused-vars
import { KEYS, PATHS } from '../../../utils/consts';
import Button from '../../../Components/Button/Button';
import { Box, ListItem, ListItemButton, ListItemText } from '@mui/material';
import { FixedSizeList } from 'react-window';
import useSessions from '../../../Hooks/useSessions';
import './Active-Dashboard.css';
import { useNavigate } from 'react-router-dom';
// import AddScheduleDialog from '../../../Components/AddSchedulePointDialog/AddSchedulePointDialog';
import { IScheduleData } from '../../../Models/responses/IScheduleData';
// import usePutData from '../../../Hooks/usePutData';
// import { useSnackbar } from '../../../Hooks/useSnackbar';
// import DeleteIcon from '@mui/icons-material/Delete';
// import EditIcon from '@mui/icons-material/Edit';
import { useQuery } from 'react-query';
import { IActiveSessionVotingsData } from '../../../Models/responses/IActiveSessionVotingsData';
import { IActiveSessionVotingData } from '../../../Models/responses/IActiveSessionVotingData';
import VotingPanel from '../../../Components/VotingPanel/VotingPanel';

const ActiveDashboard = (session: ISessionData) => {
    const navigate = useNavigate();
    const {
        getActiveSessionVotings,
        getSchedule,
        // deleteSchedulePoint,
        setSessionStatus,
        setSessionVotingStatus,
    } = useSessions();
    // eslint-disable-next-line no-unused-vars
    const [envoysNumber, setEnvoysNumber] = useState(0);
    const [envoysNumberVotes, setEnvoysNumberVotes] = useState(0);
    const [sessionVotings, setSessionVotings] =
        useState<IActiveSessionVotingData[]>();
    const [activeVoting, setActiveVoting] =
        useState<IActiveSessionVotingData>();
    // eslint-disable-next-line no-unused-vars
    const { data: schedules, refetch } = useQuery<IScheduleData[]>(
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
    useEffect(() => {
        if (sessionVotingsData !== undefined) {
            setSessionVotings(sessionVotingsData.votings);
            setEnvoysNumber(sessionVotingsData.presentEnvoysNumber);
            setActiveVoting(sessionVotingsData.activeVoting);
            setEnvoysNumberVotes(
                activeVoting !== undefined
                    ? sessionVotingsData.activeVoting.votesNumber
                    : 0
            );
        }
    }, [sessionVotingsData]);
    // const selectVoting = async (id: number) => {
    //     navigate(PATHS.EditParliamentVoting + session.id + '/' + id);
    // };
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
            if (response.succeed) navigate(0);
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
                                        // onClick={() => AddClick()}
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
                                                    {/* <IconButton
                                                        edge="end"
                                                        aria-label="delete"
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                        }}
                                                        sx={{
                                                            marginRight: '1vw',
                                                            backgroundColor:
                                                                'green',
                                                            color: 'black',
                                                        }}
                                                    >
                                                        <EditIcon />
                                                    </IconButton>
                                                    <IconButton
                                                        edge="end"
                                                        aria-label="delete"
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            handleDeleteSchedulePoint(
                                                                schedules[index]
                                                                    ?.id
                                                            );
                                                        }}
                                                        sx={{
                                                            marginRight: '2vw',
                                                            backgroundColor:
                                                                'red',
                                                            color: 'black',
                                                        }}
                                                    > */}
                                                    {/* <DeleteIcon />
                                                    </IconButton> */}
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
                                    <VotingPanel {...activeVoting} />
                                    {activeVoting !== undefined && (
                                        <h2 className="votes-number-header">
                                            Liczba posłów którzy oddali głos:{' '}
                                            {envoysNumberVotes}/{envoysNumber}
                                        </h2>
                                    )}
                                </div>
                            )}
                            {/* <div className="result-panel">
                                <ResultPanel />
                            </div> */}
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
                                                        // onClick={() =>
                                                        //     selectVoting(
                                                        //         sessionVotings[
                                                        //             index
                                                        //         ]?.id
                                                        //     )
                                                        // }
                                                        component="div"
                                                        disablePadding
                                                    >
                                                        <ListItemButton>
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
                                                        </ListItemButton>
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
