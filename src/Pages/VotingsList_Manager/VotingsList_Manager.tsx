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

const VotingsList_Manager = () => {
    const { getManagerVotings } = useData();
    const { data: managerVotings } = useQuery<IVotingsList_Presidential[]>(
        KEYS.ManagerVotings,
        () => getManagerVotings()
    );
    const darkTheme = createTheme({ palette: { mode: 'dark' } });
    const navigate = useNavigate();

    const openVoting = (votingId: number) => {
        const selectedVoting = managerVotings?.find(
            (item) => item.id == votingId
        );
        selectedVoting?.statusId == 0
            ? navigate(PATHS.AddCandidates + votingId)
            : navigate(PATHS.FillPresidentialVotingData + votingId);
    };

    return (
        <div className="form-container table">
            <ThemeProvider theme={darkTheme}>
                <h1 className="header">Lista Twoich głosowań</h1>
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
                                    Czas zakończenia
                                </TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {managerVotings?.map((voting) => (
                                <TableRow
                                    key={voting.id}
                                    className="singleRow"
                                    onClick={() => openVoting(voting.id)}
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
                                        {voting.endDate
                                            ?.toString()
                                            .replace('T', ' ')}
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
