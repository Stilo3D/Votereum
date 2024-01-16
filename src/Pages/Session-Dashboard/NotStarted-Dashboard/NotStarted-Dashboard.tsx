import React, { useState } from 'react';
import { ISessionData } from '../../../Models/responses/ISessionData';
import { KEYS, PATHS } from '../../../utils/consts';
import Button from '../../../Components/Button/Button';
import {
    Box,
    IconButton,
    ListItem,
    ListItemButton,
    ListItemText,
} from '@mui/material';
import { FixedSizeList } from 'react-window';
import { ISessionVotingsData } from '../../../Models/responses/ISessionVotingsData';
import useSessions from '../../../Hooks/useSessions';
import './NotStarted-Dashboard.css';
import { useNavigate } from 'react-router-dom';
import AddScheduleDialog from '../../../Components/AddSchedulePointDialog/AddSchedulePointDialog';
import { IScheduleData } from '../../../Models/responses/IScheduleData';
import usePutData from '../../../Hooks/usePutData';
import { useSnackbar } from '../../../Hooks/useSnackbar';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import { useQuery } from 'react-query';

const NotStartedDashboard = (session: ISessionData) => {
    const navigate = useNavigate();
    const [editingMode, setToEditingMode] = useState(false);
    const [idUpdate, setIdUpdate] = useState(0);
    const [editContent, setEditContent] = useState('');
    const [editOrder, setEditOrder] = useState(0);
    const {
        getSessionVotings,
        getSchedule,
        deleteSchedulePoint,
        setSessionStatus,
    } = useSessions();
    const { addEditSchedulePoint } = usePutData();
    const [openDialog, setOpenDialog] = useState(false);
    const showSnackbar = useSnackbar();
    const { data: schedules, refetch } = useQuery<IScheduleData[]>(
        KEYS.SessionSchedule,
        () => getSchedule(session.id)
    );
    const { data: sessionVotings } = useQuery<ISessionVotingsData[]>({
        queryKey: KEYS.SessionVotings,
        queryFn: () => getSessionVotings(session.id),
    });

    const selectVoting = async (id: number) => {
        navigate(PATHS.EditParliamentVoting + session.id + '/' + id);
    };
    const changeStatusClick = async () => {
        const result = window.confirm(
            'Czy na pewno chcesz chcesz rozpocząć posiedzenie sejmu?'
        );
        if (result) {
            const response = await setSessionStatus(session.id, null);
            if (response.succeed) navigate(0);
        }
    };

    const handleOpenDialog = () => {
        setOpenDialog(true);
    };

    const handleCloseDialog = () => {
        setOpenDialog(false);
    };

    const handleAddPoint = async (scheduleContent: string, order: number) => {
        const response = await addEditSchedulePoint({
            Id: 0,
            Content: scheduleContent,
            Session: session.id,
            Order: order,
        });
        if (response.succeed) {
            refetch();
            showSnackbar(response.message || '', 'success');
        } else
            showSnackbar(
                response.message || 'Wystąpił nieoczekiwany błąd',
                'error'
            );
    };

    const handleEditPoint = async (
        scheduleContent: string,
        order: number,
        id: number
    ) => {
        const response = await addEditSchedulePoint({
            Id: id,
            Content: scheduleContent,
            Session: session.id,
            Order: order,
        });
        if (response.succeed) {
            refetch();
            showSnackbar(response.message || '', 'success');
        } else {
            showSnackbar(
                response.message || 'Wystąpił nieoczekiwany błąd',
                'error'
            );
        }
    };

    const AddClick = () => {
        setToEditingMode(false);
        setIdUpdate(0);
        setEditContent('');
        setEditOrder(0);
        handleOpenDialog();
    };

    const handleDeleteSchedulePoint = async (pointId: number) => {
        const result = window.confirm(
            'Czy na pewno chcesz usunąć ten punkt harmonogramu?'
        );
        if (result) {
            const response = await deleteSchedulePoint(pointId);
            if (response.succeed) {
                refetch();
                showSnackbar(response.message || '', 'success');
            } else {
                showSnackbar(
                    response.message || 'Wystąpił nieoczekiwany błąd',
                    'error'
                );
            }
        }
    };

    return (
        <div className="not-started-container">
            {schedules !== undefined && (
                <>
                    <div className="creating-button-container">
                        <div className="createVoting-div-addSchedulePoint">
                            <AddScheduleDialog
                                open={openDialog}
                                onClose={handleCloseDialog}
                                onAddPoint={handleAddPoint}
                                onEditPoint={handleEditPoint}
                                editingMode={editingMode}
                                idUpdate={idUpdate}
                                editContent={editContent}
                                editOrder={editOrder}
                                startOrder={schedules.length + 1}
                            />
                        </div>
                        <div className="create-session-voting-container">
                            <Button
                                text="Dodaj Głosowanie"
                                link={PATHS.AddParliamentVoting + session.id}
                                className="btn"
                            />
                            <Button
                                text="Dodaj daty posiedzenia"
                                link={PATHS.AddSessionDates + session.id}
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
                                        onClick={() => AddClick()}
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
                                                    <IconButton
                                                        edge="end"
                                                        aria-label="delete"
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            setToEditingMode(
                                                                true
                                                            );
                                                            setIdUpdate(
                                                                schedules[index]
                                                                    ?.id
                                                            );
                                                            setEditContent(
                                                                schedules[index]
                                                                    ?.content
                                                            );
                                                            setEditOrder(
                                                                schedules[index]
                                                                    ?.order
                                                            );
                                                            handleOpenDialog();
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
                                                    >
                                                        <DeleteIcon />
                                                    </IconButton>
                                                </ListItem>
                                            )}
                                        </FixedSizeList>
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
                                        {sessionVotings !== undefined && (
                                            <FixedSizeList
                                                height={400}
                                                width={'100%'}
                                                itemSize={70}
                                                itemCount={
                                                    sessionVotings.length
                                                }
                                                overscanCount={5}
                                            >
                                                {({ index, style }) => (
                                                    <ListItem
                                                        style={style}
                                                        key={index}
                                                        onClick={() =>
                                                            selectVoting(
                                                                sessionVotings[
                                                                    index
                                                                ]?.id
                                                            )
                                                        }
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
                            text="Zatwierdź posiedzenie"
                            onClick={() => changeStatusClick()}
                            className="btn"
                        ></Button>
                    </div>
                </>
            )}
        </div>
    );
};

export default NotStartedDashboard;
