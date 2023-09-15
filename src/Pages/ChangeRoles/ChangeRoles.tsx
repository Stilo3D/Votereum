import React, { useEffect, useState } from "react";
import "./ChangeRoles.css";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import TablePagination from "@mui/material/TablePagination";
import FormControl from "@mui/material/FormControl";
import Select, { SelectChangeEvent } from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import Paper from "@mui/material/Paper";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import InputLabel from "@mui/material/InputLabel";
import Button from "@mui/material/Button";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import useData from "../../Hooks/useData";
import { IUsersData } from "../../Models/responses/IUsersData";

const ChangeRoles = () => {
  const { getUsersData } = useData();
  const [data,setData] = useState<IUsersData[]>([]);
  useEffect(() => {
    const getUsers = async () => {
        const users = await getUsersData();
        const data = JSON.stringify(users.data);
        const usersData: IUsersData[] = JSON.parse(data);
        setData(usersData);
    };
    getUsers();
}, []);


  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [selectedValue, setSelectedValue] = React.useState<number>(0);
  
  const darkTheme = createTheme({ palette: { mode: "dark" } });
  // const data = [
  //   { id: 1, name: "Item 1" },
  //   { id: 2, name: "Item 2" },
  //   { id: 3, name: "Item 3" },
  //   { id: 4, name: "Item 4" },
  //   { id: 5, name: "Item 5" },
  //   { id: 6, name: "Item 6" },
  //   { id: 7, name: "Item 7" },
  //   { id: 8, name: "Item 8" },
  //   { id: 9, name: "Item 9" },
  //   { id: 10, name: "Item 10" },
  // ];

  const handleChangePage = (event: unknown, newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<{ value: unknown }>
  ) => {
    setRowsPerPage(parseInt(event.target.value as string, 10));
    setPage(0);
  };

  const handleChange = (event: SelectChangeEvent<string>, id: number) => {
    setSelectedValue(Number(event.target.value));
  };

  const handleButtonClick = (id: number, roleId:number) => {
    //console.log(`Wybrano dla ID ${id}: ${selectedValue}`);
  };

  const startIndex = page * rowsPerPage;
  const endIndex = startIndex + rowsPerPage;

  const paginatedData = data.slice(startIndex, endIndex);

  return (
    <div className="form-container table">
      <h1 className="header">Zarządzanie rolami Użytkowników</h1>
      <ThemeProvider theme={darkTheme}>
        <TableContainer component={Paper} elevation={0}>
          <Table sx={{ minHeight: 500 }} aria-label="simple table">
            <TableHead>
              <TableRow>
                <TableCell style={{textAlign: 'center'}} >ID</TableCell>
                <TableCell style={{textAlign: 'center'}} >Imie</TableCell>
                <TableCell style={{textAlign: 'center'}} >Nazwisko</TableCell>
                <TableCell style={{textAlign: 'center'}} >PESEL</TableCell>
                <TableCell style={{textAlign: 'center'}} >Rola</TableCell>
                <TableCell style={{textAlign: 'center'}} >Zatwierdź</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {paginatedData?.map((item) => (
                <TableRow key={item.id}>
                  <TableCell style={{ width: '5%',textAlign: 'center' }}>{item.id}</TableCell>
                  <TableCell style={{ width: '25%',textAlign: 'center' }}>{item.name}</TableCell>
                  <TableCell style={{ width: '25%',textAlign: 'center' }}>{item.surname}</TableCell>
                  <TableCell style={{ width: '20%',textAlign: 'center' }}>{item.pesel}</TableCell>
                  <TableCell style={{ width: '15%',textAlign: 'center' }}>
                    {/* ComboBox */}
                    <FormControl style={{ minWidth: "100%" }}>
                      <InputLabel id="combo-label">Wybierz opcję</InputLabel>
                      <Select
                        labelId="combo-label"
                        id="combo"
                        value={item.roleId.toString()}
                        disabled = {item.roleId===1}
                        onChange={(event: SelectChangeEvent<string>) =>
                          handleChange(event, selectedValue)
                        }
                      >
                        {item.roleId!==1 ? null: (<MenuItem value={1}>Owner</MenuItem>)}
                        <MenuItem value={2}>Admin</MenuItem>
                        <MenuItem value={3}>Poseł</MenuItem>
                        <MenuItem value={4}>Użytkownik</MenuItem>
                      </Select>
                    </FormControl>
                  </TableCell>
                  <TableCell style={{ width: '10%',textAlign: 'center' }}>
                    <Button
                     variant="contained"
                     color="primary"
                     size="small"
                     onClick={() => handleButtonClick(item.id, selectedValue)}
                     style={{ backgroundColor: 'green', borderRadius: '5vh', width: '1vw'}}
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
            onChange={(e) => handleChangePage(e, e.target.value as number)}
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
