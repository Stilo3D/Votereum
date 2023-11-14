import { useEffect, useState } from 'react';
import * as React from 'react';
import './PresidentialVotingsList.css';
import useData from '../../Hooks/useData';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { IPresidentialVotingsList } from '../../Models/responses/IPresidentialVotingsList';

const PresidentialVotingsList = () => {
    const { getManagerVotings } = useData();
    const darkTheme = createTheme({ palette: { mode: 'dark' } });
    const [data, setData] = useState<IPresidentialVotingsList[]>([]);

    function sortByDate(votings: IPresidentialVotingsList[]) {
        votings.sort(
            (a: IPresidentialVotingsList, b: IPresidentialVotingsList) => {
                return +new Date(a.endDate) - +new Date(b.endDate); //+ changes date to number
            }
        );
        return votings;
    }

    useEffect(() => {
        const getManagerVotingsList = async () => {
            const response = await getManagerVotings();
            const data = JSON.stringify(response.data);
            const allData = JSON.parse(data);
            const votingsData: IPresidentialVotingsList[] = allData.votings;
            setData(sortByDate(votingsData));
        };
        getManagerVotingsList();
    }, []);

    return (
        <div className="form-container table">
            <ThemeProvider theme={darkTheme}>
                <h1 className="header">Lista wyborów prezydenckich</h1>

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
                            {data?.map((voting) => (
                                <TableRow key={voting.id} className="singleRow">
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
                                        {voting.statusNr == 2
                                            ? 'Zakończone'
                                            : voting.statusNr == 1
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

export default PresidentialVotingsList;
