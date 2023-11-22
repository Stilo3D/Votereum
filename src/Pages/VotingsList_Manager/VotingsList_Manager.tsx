import { useEffect, useState } from 'react';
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
import { PATHS } from '../../utils/consts';
import { useNavigate } from 'react-router-dom';
import IVotingsList_Presidential from '../../Models/responses/IVotingsList_Presidential';

const VotingsList_Manager = () => {
    const { getManagerVotings } = useData();
    const darkTheme = createTheme({ palette: { mode: 'dark' } });
    const [votings, setVotings] = useState<IVotingsList_Presidential[]>([]);
    const navigate = useNavigate();

    function sortByDate(votings: IVotingsList_Presidential[]) {
        votings.sort(
            (a: IVotingsList_Presidential, b: IVotingsList_Presidential) => {
                return +new Date(a.endDate) - +new Date(b.endDate); //+ changes date to number
            }
        );
        return votings;
    }

    function sortByStatus(votings: IVotingsList_Presidential[]) {
        votings.sort(
            (a: IVotingsList_Presidential, b: IVotingsList_Presidential) => {
                return a.statusId - b.statusId; //+ changes date to number
            }
        );
        return votings;
    }

    const openVoting = (votingId: number) => {
        const selectedVoting = votings.find((item) => item.id == votingId);
        selectedVoting?.statusId == 0
            ? navigate(PATHS.AddCandidates + votingId)
            : navigate(PATHS.UpdateVoting + votingId);
    };

    useEffect(() => {
        const getManagerVotingsList = async () => {
            const response = await getManagerVotings();
            const data = JSON.stringify(response.data);
            const allData = JSON.parse(data);
            const votingsData: IVotingsList_Presidential[] = allData.votings;
            setVotings(sortByStatus(sortByDate(votingsData)));
        };
        getManagerVotingsList();
    }, []);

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
                            {votings?.map((voting) => (
                                <TableRow
                                    key={voting.id}
                                    className="singleRow"
                                    onClick={() => openVoting(voting.id)}
                                >
                                    <TableCell
                                        style={{
                                            width: '20%',
                                        }}
                                    >
                                        {voting.name}
                                    </TableCell>
                                    <TableCell
                                        style={{
                                            width: '25%',
                                        }}
                                    >
                                        {voting.description}
                                    </TableCell>
                                    <TableCell
                                        style={{
                                            width: '5%',
                                        }}
                                    >
                                        {voting.statusId == 2
                                            ? 'Zakończone'
                                            : voting.statusId == 1
                                            ? 'Aktywne'
                                            : 'Do aktywacji'}
                                    </TableCell>
                                    <TableCell
                                        style={{
                                            width: '10%',
                                        }}
                                    >
                                        {voting.endDate
                                            .toString()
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
