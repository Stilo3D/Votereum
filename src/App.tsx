import React, { useEffect } from 'react';
import './App.css';
// import Snackbar from '@mui/material/Snackbar';
// import Stack from '@mui/material/Stack';
import MuiAlert, { AlertProps } from '@mui/material/Alert';
import { LOCALSTORAGE, PATHS } from './utils/consts';
import jwtDecode from 'jwt-decode';
//import { UserContext } from "./Zustand/useStore";
import Home from './Pages/Home/Home';
import NavBar from './Components/NavBar/NavBar';
import { Route, Routes } from 'react-router-dom';
import ProtectedRoutes from './Components/ProtectedRoutes';
import LogoutComponent from './Pages/Logout/Logout';
import Register from './Pages/Register/Register';
import Login from './Pages/Login/Login';
import CreateVoting from './Pages/CreateVoting/CreateVoting';
import ChangeRoles from './Pages/ChangeRoles/ChangeRoles';
import useUserStore from './Zustand/useStore';
import UserHome from './Pages/UserHome/UserHome';
import AuthService from './Services/AuthService';
import Vote from './Pages/Vote/Vote';
import RightsVoteValidity from './Components/RightsVoteValidity/RightsVoteValidity';
import { SnackbarProvider } from './Hooks/useSnackbar';

// eslint-disable-next-line prefer-arrow-callback, no-unused-vars
const Alert = React.forwardRef<HTMLDivElement, AlertProps>(function Alert(
    props,
    ref
) {
    return <MuiAlert elevation={6} ref={ref} variant="filled" {...props} />;
});
function App() {
    //const { login: loginContext, setRole } = useContext(UserContext);
    //const [open, setOpen] = useState(false);
    const { login } = useUserStore();
    const { startTokenValidityCheck } = AuthService();
    // const handleClose = (
    //     event?: React.SyntheticEvent | Event,
    //     reason?: string
    // ) => {
    //     if (reason === 'clickaway') {
    //         return;
    //     }

    //     setOpen(false);
    // };

    useEffect(() => {
        const token = localStorage.getItem(LOCALSTORAGE.accessToken);
        if (token) {
            //loginContext();
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            const decodedToken: any = jwtDecode(token);
            // eslint-disable-next-line no-debugger
            login({ id: decodedToken.sub, role: decodedToken.roleName });
        }
    }, []);

    // return (
    //   <div className="App">
    //     <Stack spacing={2} sx={{ width: "100%" }}>
    //       <Snackbar
    //         anchorOrigin={{ vertical: "top", horizontal: "center" }}
    //         open={open}
    //         autoHideDuration={6000}
    //         onClose={handleClose}
    //       >
    //         <Alert
    //           onClose={handleClose}
    //           severity="success"
    //           sx={{ width: "100%" }}
    //         >
    //           Zarejestrowano pomyślnie
    //         </Alert>
    //       </Snackbar>
    //     </Stack>
    //   </div>
    // );

    useEffect(() => {
        // Wywołaj startTokenValidityCheck z klasy TokenService
        const stopTokenCheck = startTokenValidityCheck();

        // Wyłącz interwał po zakończeniu komponentu
        return () => {
            stopTokenCheck();
        };
    }, []);

    return (
        <SnackbarProvider>
            <div className="app">
                <NavBar />
                <Routes>
                    <Route path={PATHS.Home} element={<Home />} />
                    <Route path={PATHS.Login} element={<Login />} />
                    <Route path={PATHS.Register} element={<Register />} />
                    <Route path={PATHS.Logout} element={<LogoutComponent />} />
                    <Route element={<ProtectedRoutes />}>
                        <Route
                            path={PATHS.CreateVoting}
                            element={<CreateVoting />}
                        />
                        <Route
                            path={PATHS.ChangeRoles}
                            element={<ChangeRoles />}
                        />
                        <Route path={PATHS.UserHome} element={<UserHome />} />
                    </Route>
                    <Route element={<RightsVoteValidity />}>
                        <Route path={PATHS.Vote} element={<Vote />} />
                        <Route path={PATHS.VoteDef} element={<Vote />} />
                    </Route>
                </Routes>
            </div>
        </SnackbarProvider>
    );
}

export default App;
