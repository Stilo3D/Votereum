import './VotingsList_Manager.css';
import useData from '../../Hooks/useData';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { KEYS, PATHS } from '../../utils/consts';
import { useNavigate } from 'react-router-dom';
import IVotingsList_Presidential from '../../Models/responses/IVotingsList_Presidential';
import { useQuery } from 'react-query';
import { ISessionData } from '../../Models/responses/ISessionData';
import useSessions from '../../Hooks/useSessions';
import { useEffect, useState } from 'react';
import useStore from '../../Zustand/useStore';

interface aggregatedVotingProcedure {
    id: number;
    statusId: number;
    name: string;
    description: string;
    date: Date;
    statusName: string;
    type: number;
}

const VotingsList_Manager = () => {
    const { getManagerVotings } = useData();
    const { data: managerVotings } = useQuery<IVotingsList_Presidential[]>(
        KEYS.ManagerVotings,
        () => getManagerVotings()
    );
    const { getSessions } = useSessions();
    const { data: parliamentSessions = [] } = useQuery<ISessionData[]>(
        KEYS.ManagerParliamentVotings,
        () => getSessions()
    );
    const [votingsData, setVotingsData] = useState<aggregatedVotingProcedure[]>(
        []
    );
    const darkTheme = createTheme({ palette: { mode: 'dark' } });
    const navigate = useNavigate();
    const { user } = useStore();

    const openVoting = (selectedVoting: aggregatedVotingProcedure) => {
        if (selectedVoting.type == 1)
            navigate(PATHS.UpdateSession + selectedVoting.id);
        else
            selectedVoting?.statusId == 0
                ? navigate(PATHS.AddCandidates + selectedVoting.id)
                : navigate(
                      PATHS.FillPresidentialVotingData + selectedVoting.id
                  );
    };

    useEffect(() => {
        setVotingsData([]);
        const aggregatedData: aggregatedVotingProcedure[] = [];

        parliamentSessions.forEach((session) => {
            aggregatedData.push({
                id: session.id,
                statusId: session.statusId,
                description: session.description,
                name: session.name,
                date: session.newestDate || new Date(0),
                statusName: session.statusName,
                type: 1,
            });
        });

        managerVotings?.forEach((voting) => {
            aggregatedData.push({
                id: voting.id,
                description: voting.description,
                statusId: voting.statusId,
                name: voting.name,
                date: voting.endDate,
                statusName: voting.statusName,
                type: 0,
            });
        });
        aggregatedData.sort((a, b) => {
            if (a.statusId !== b.statusId) {
                return a.statusId - b.statusId;
            } else return +new Date(b.date) - +new Date(a.date);
        });
        setVotingsData(aggregatedData);
    }, [parliamentSessions, managerVotings]);

    return (
        <div className="form-container table">
            <ThemeProvider theme={darkTheme}>
                <h1 className="header">
                    {user?.isEnvoy ? 'Lista posiedzeń' : 'Lista głosowań'}
                </h1>
                <TableContainer component={Paper} elevation={0}>
                    <Table sx={{ minHeight: 50 }} aria-label="simple table">
                        <TableHead>
                            <TableRow>
                                <TableCell className="titleHeader firstHeader">
                                    Tytuł
                                </TableCell>
                                <TableCell className="titleHeader secondHeader">
                                    Opis
                                </TableCell>

                                <TableCell className="titleHeader thirdHeader">
                                    Status
                                </TableCell>
                                <TableCell className="titleHeader fourthHeader">
                                    Data
                                </TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {votingsData?.map((voting) => (
                                <TableRow
                                    key={`${voting.type}${voting.id}`}
                                    className="singleRow"
                                    onClick={() => openVoting(voting)}
                                    style={{}}
                                >
                                    <TableCell
                                        style={{
                                            width: '15vw',
                                        }}
                                    >
                                        <div className="manager-votings-cell">
                                            {voting.name}
                                        </div>
                                    </TableCell>
                                    <TableCell
                                        style={{
                                            width: '30vw',
                                        }}
                                    >
                                        <div className="manager-votings-cell">
                                            {voting.description}{' '}
                                        </div>
                                    </TableCell>
                                    <TableCell
                                        style={{
                                            width: '7vw',
                                        }}
                                    >
                                        {voting.statusName}
                                    </TableCell>
                                    <TableCell
                                        style={{
                                            width: '15vw',
                                        }}
                                    >
                                        {new Date(voting.date).getFullYear() >
                                        2000
                                            ? voting.date
                                                  ?.toString()
                                                  .slice(0, -3)
                                                  .replace('T', ' ')
                                            : 'Brak danych'}
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </ThemeProvider>
        </div>
    );
};

export default VotingsList_Manager;
