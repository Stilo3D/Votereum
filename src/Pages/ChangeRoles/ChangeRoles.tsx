import React, { useEffect, useState } from 'react';
import './ChangeRoles.css';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import TablePagination from '@mui/material/TablePagination';
import FormControl from '@mui/material/FormControl';
import Select, { SelectChangeEvent } from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import Paper from '@mui/material/Paper';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import InputLabel from '@mui/material/InputLabel';
import Button from '@mui/material/Button';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import SearchIcon from '@mui/icons-material/Search';
import useData from '../../Hooks/useData';
import { IUsersData } from '../../Models/responses/IUsersData';
import { ISelectedValues } from '../../Models/ISelectedValues';
import { IRolesData } from '../../Models/responses/IRolesData';
import { ISetRole } from '../../Models/requests/ISetRole';
import Snackbar from '@mui/material/Snackbar';
import Stack from '@mui/material/Stack';
import MuiAlert, { AlertProps } from '@mui/material/Alert';
import { TextField } from '@mui/material';

// eslint-disable-next-line prefer-arrow-callback
const Alert = React.forwardRef<HTMLDivElement, AlertProps>(function Alert(
    props,
    ref
) {
    return <MuiAlert elevation={6} ref={ref} variant="filled" {...props} />;
});

const ChangeRoles = () => {
    const { getFilteredUsersData, getRolesData, setUserRole } = useData();
    const [data, setData] = useState<IUsersData[]>([]);
    const [search, setSearch] = useState('');
    const [rolesData, setRolesData] = useState<IRolesData[]>([]);
    const [selectedValues, setSelectedValues] = useState<ISelectedValues>({});
    const [responseMessage, setResponseMessage] = useState('');
    const [open, setOpen] = useState(false);
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(5);
    const darkTheme = createTheme({ palette: { mode: 'dark' } });

    useEffect(() => {
        const getRoles = async () => {
            const response = await getRolesData();
            const data = JSON.stringify(response.data);
            const rolesData = JSON.parse(data);
            const roles: IRolesData[] = rolesData.roles;
            setRolesData(roles);
        };
        getRoles();
    }, []);

    const handleChangePage = (event: unknown, newPage: number) => {
        setPage(newPage);
    };

    const handleChangeRowsPerPage = (
        event: React.ChangeEvent<{ value: unknown }>
    ) => {
        setRowsPerPage(parseInt(event.target.value as string, 10));
        setPage(0);
    };

    const handleChange = (event: SelectChangeEvent<string>, userId: number) => {
        setSelectedValues({
            ...selectedValues,
            [userId]: Number(event.target.value),
        });
    };

    const handleButtonClick = async (id: number) => {
        const request: ISetRole = { userId: id, roleId: selectedValues[id] };
        const response = await setUserRole(request);
        setResponseMessage(response.data as string);
        setOpen(true);
    };

    const handleSearchClick = async () => {
        const response = await getFilteredUsersData(search);
        if (response.succeed) {
            const data = JSON.stringify(response.data);
            const usersData = JSON.parse(data);
            const users: IUsersData[] = usersData.users;

            const newSelectedValues: Record<number, number> = {};
            users.forEach((element) => {
                newSelectedValues[element.id] = element.roleId;
            });

            console.log(newSelectedValues);
            setSelectedValues(newSelectedValues);
            setData(users);
        }
    };

    const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setSearch(event.target.value);
    };

    const handleClose = (
        event?: React.SyntheticEvent | Event,
        reason?: string
    ) => {
        if (reason === 'clickaway') {
            return;
        }

        setOpen(false);
    };

    const startIndex = page * rowsPerPage;
    const endIndex = startIndex + rowsPerPage;

    const paginatedData = data.slice(startIndex, endIndex);
    return (
        <div className="form-container table">
            <Stack spacing={2} sx={{ width: '100%' }}>
                <Snackbar
                    anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
                    open={open}
                    autoHideDuration={6000}
                    onClose={handleClose}
                >
                    <Alert
                        onClose={handleClose}
                        severity="success"
                        sx={{ width: '100%' }}
                    >
                        {responseMessage}
                    </Alert>
                </Snackbar>
            </Stack>
            <ThemeProvider theme={darkTheme}>
                <div className="search">
                    <TextField
                        type="text"
                        name="Search"
                        className="input-text"
                        label="Wyszukiwanie"
                        variant="filled"
                        onChange={handleSearchChange}
                    />
                    <Button
                        variant="contained"
                        color="primary"
                        size="small"
                        onClick={() => handleSearchClick()}
                        disabled={search === null || search === ''}
                        style={{
                            backgroundColor: '#06847c',
                            borderRadius: '5vh',
                            width: '100%',
                            height: '5vh',
                            marginTop: '1vh',
                        }}
                    >
                        <SearchIcon /> POBIERZ DANE
                    </Button>
                </div>
                <h1 className="header">Zarządzanie rolami Użytkowników</h1>
                <TableContainer component={Paper} elevation={0}>
                    <Table sx={{ minHeight: 100 }} aria-label="simple table">
                        <TableHead>
                            <TableRow>
                                <TableCell style={{ textAlign: 'center' }}>
                                    ID
                                </TableCell>
                                <TableCell style={{ textAlign: 'center' }}>
                                    Imie
                                </TableCell>
                                <TableCell style={{ textAlign: 'center' }}>
                                    Nazwisko
                                </TableCell>
                                <TableCell style={{ textAlign: 'center' }}>
                                    PESEL
                                </TableCell>
                                <TableCell style={{ textAlign: 'center' }}>
                                    Rola
                                </TableCell>
                                <TableCell style={{ textAlign: 'center' }}>
                                    Zatwierdź
                                </TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {paginatedData?.map((user) => (
                                <TableRow key={user.id}>
                                    <TableCell
                                        style={{
                                            width: '5%',
                                            textAlign: 'center',
                                        }}
                                    >
                                        {user.id}
                                    </TableCell>
                                    <TableCell
                                        style={{
                                            width: '25%',
                                            textAlign: 'center',
                                        }}
                                    >
                                        {user.name}
                                    </TableCell>
                                    <TableCell
                                        style={{
                                            width: '25%',
                                            textAlign: 'center',
                                        }}
                                    >
                                        {user.surname}
                                    </TableCell>
                                    <TableCell
                                        style={{
                                            width: '20%',
                                            textAlign: 'center',
                                        }}
                                    >
                                        {user.pesel}
                                    </TableCell>
                                    <TableCell
                                        style={{
                                            width: '15%',
                                            textAlign: 'center',
                                        }}
                                    >
                                        {/* ComboBox */}
                                        <FormControl
                                            style={{ minWidth: '100%' }}
                                        >
                                            <InputLabel id="combo-label">
                                                Wybierz opcję
                                            </InputLabel>
                                            <Select
                                                labelId="combo-label"
                                                id="combo"
                                                value={selectedValues[
                                                    user.id
                                                ].toString()}
                                                disabled={user.roleId === 1}
                                                onChange={(
                                                    event: SelectChangeEvent<string>
                                                ) =>
                                                    handleChange(event, user.id)
                                                }
                                            >
                                                {rolesData?.map((role) =>
                                                    user.roleId !== 1 &&
                                                    role.roleId === 1 ? null : (
                                                        <MenuItem
                                                            key={role.roleId}
                                                            value={role.roleId}
                                                        >
                                                            {role.polishName}
                                                        </MenuItem>
                                                    )
                                                )}
                                            </Select>
                                        </FormControl>
                                    </TableCell>
                                    <TableCell
                                        style={{
                                            width: '10%',
                                            textAlign: 'center',
                                        }}
                                    >
                                        <Button
                                            variant="contained"
                                            color="primary"
                                            size="small"
                                            onClick={() =>
                                                handleButtonClick(user.id)
                                            }
                                            style={{
                                                backgroundColor: 'green',
                                                borderRadius: '5vh',
                                                width: '1vw',
                                            }}
                                        >
                                            <CheckCircleIcon />
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>

                <TablePagination
                    rowsPerPageOptions={[1, 2, 5, 10, 25]}
                    component="div"
                    count={data.length}
                    rowsPerPage={rowsPerPage}
                    page={page}
                    onPageChange={handleChangePage}
                    onRowsPerPageChange={handleChangeRowsPerPage}
                />

                <FormControl>
                    <Select
                        value={page}
                        onChange={(e) =>
                            handleChangePage(e, e.target.value as number)
                        }
                    >
                        {Array.from(
                            { length: Math.ceil(data.length / rowsPerPage) },
                            (_, index) => (
                                <MenuItem key={index} value={index}>
                                    {index + 1}
                                </MenuItem>
                            )
                        )}
                    </Select>
                </FormControl>
            </ThemeProvider>
        </div>
    );
};

export default ChangeRoles;
