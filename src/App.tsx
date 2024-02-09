import React, { useEffect } from 'react';
import './App.css';
import { LOCALSTORAGE, PATHS } from './utils/consts';
import jwtDecode from 'jwt-decode';
import Home from './Pages/Home/Home';
import NavBar from './Components/NavBar/NavBar';
import { Route, Routes } from 'react-router-dom';
import ProtectedRoutes from './Components/ProtectedRoutes';
import Register from './Pages/Register/Register';
import Login from './Pages/Login/Login';
import CreateVoting from './Pages/CreateVoting/CreateVotingProcedure';
import UserList from './Pages/UsersList/UsersList';
import useUserStore from './Zustand/useStore';
import UserHome from './Pages/UserHome/UserHome';
import AuthService from './Services/AuthService';
import Vote from './Pages/Vote/Vote';
import RightsVoteValidity from './Components/RightsVoteValidity/RightsVoteValidity';
import { SnackbarProvider } from './Hooks/useSnackbar';
import Manage from './Pages/Manage/Manage';
import Votes from './Pages/VotingsList/VotingsList';
import AddCandidates from './Pages/AddCandidates/AddCandidates';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import SessionDashboard from './Pages/Session-Dashboard/Session-Dashboard';
import AddEditParliamentVoting from './Pages/AddEditParliamentVoting/AddEditParliamentVoting';
import VotingsList_Manager from './Pages/VotingsList_Manager/VotingsList_Manager';
import FillPresidentialVotingData from './Pages/FillPresidentialVotingData/FillPresidentialVotingData';
import VotingResults from './Pages/VotingResults/VotingResults';
import { UnauthorizedLogoutInterceptor } from './Setup/axios/AuthInstance';
import EnvoysDashboard from './Pages/Envoys-Dashboard/Envoys-Dashboard';
import AddSessionDates from './Pages/AddSessionDates/AddSessionDates';
import ResetPassword from './Pages/Reset-Password/Reset-Password';
import useData from './Hooks/useData';
import { IUsersData } from './Models/responses/IUsersData';
// eslint-disable-next-line react-hooks/rules-of-hooks
const { getUserData } = useData();

const getUser = async (id: number) => {
    const response = await getUserData(id);

    if (response.succeed) {
        const data = JSON.stringify(response.data);
        const usersData = JSON.parse(data);
        const user: IUsersData = usersData.user;
        return user;
    }
};

function App() {
    const { login, isLogged } = useUserStore();
    const { startTokenValidityCheck } = AuthService();
    const darkTheme = createTheme({ palette: { mode: 'dark' } });
    useEffect(() => {
        const token = localStorage.getItem(LOCALSTORAGE.accessToken);
        if (token) {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            const decodedToken: any = jwtDecode(token);
            getUser(decodedToken.sub).then((user) => {
                if (user === undefined)
                    return {
                        succeed: false,
                        message: 'Nie udało się pobrać danych użytkownika',
                    };
                login({
                    id: user.id,
                    name: user.name,
                    surname: user.surname,
                    role: user.roleName,
                    roleName: user.polishRoleName,
                    isEnvoy: user.isEnvoy,
                    position: user.position,
                });
            });
        }
    }, []);

    useEffect(() => {
        const stopTokenCheck = startTokenValidityCheck();
        return () => {
            stopTokenCheck();
        };
    }, []);

    return (
        <ThemeProvider theme={darkTheme}>
            <SnackbarProvider>
                <UnauthorizedLogoutInterceptor>
                    <div className="app">
                        <NavBar />
                        <Routes>
                            <Route
                                path={PATHS.Home}
                                element={isLogged ? <UserHome /> : <Home />}
                            />
                            <Route path={PATHS.Login} element={<Login />} />
                            <Route
                                path={PATHS.ResetPassword}
                                element={<ResetPassword />}
                            />
                            <Route
                                path={PATHS.Register}
                                element={<Register />}
                            />
                            <Route element={<ProtectedRoutes />}>
                                <Route
                                    path={PATHS.CreateVotingProcedure}
                                    element={<CreateVoting typeId={0} />}
                                />
                                <Route
                                    path={
                                        PATHS.FillPresidentialVotingData +
                                        ':votingProcedureId'
                                    }
                                    element={<FillPresidentialVotingData />}
                                />
                                <Route
                                    path={
                                        PATHS.UpdateVoting +
                                        ':votingProcedureId'
                                    }
                                    element={<CreateVoting typeId={1} />}
                                />
                                <Route
                                    path={PATHS.DisplayManagerVotingsList}
                                    element={<VotingsList_Manager />}
                                />
                                <Route
                                    path={PATHS.AddCandidates + ':votingId'}
                                    element={<AddCandidates />}
                                />
                                <Route
                                    path={PATHS.AddSessionDates + ':sessionId'}
                                    element={<AddSessionDates />}
                                />
                                <Route
                                    path={
                                        PATHS.DisplayVotingResults + ':votingId'
                                    }
                                    element={<VotingResults />}
                                />
                                <Route
                                    path={
                                        PATHS.UpdateSession +
                                        ':votingProcedureId'
                                    }
                                    element={<CreateVoting typeId={2} />}
                                />
                                <Route
                                    path={PATHS.Manage}
                                    element={<Manage />}
                                ></Route>
                                <Route
                                    path={PATHS.UsersList}
                                    element={<UserList />}
                                />
                                <Route
                                    path={PATHS.UserHome}
                                    element={<UserHome />}
                                />
                                <Route path={PATHS.Votes} element={<Votes />} />
                                <Route
                                    path={PATHS.SessionDashboard + ':sessionId'}
                                    element={<SessionDashboard />}
                                ></Route>
                                <Route
                                    path={PATHS.EnvoysDashboard}
                                    element={<EnvoysDashboard />}
                                ></Route>
                                <Route
                                    path={
                                        PATHS.AddParliamentVoting + ':sessionId'
                                    }
                                    element={<AddEditParliamentVoting />}
                                ></Route>
                                <Route
                                    path={
                                        PATHS.EditParliamentVoting +
                                        ':sessionId/:votingId'
                                    }
                                    element={<AddEditParliamentVoting />}
                                ></Route>
                            </Route>
                            <Route element={<RightsVoteValidity />}>
                                <Route path={PATHS.Vote} element={<Vote />} />
                                <Route
                                    path={PATHS.VoteDef}
                                    element={<Vote />}
                                />
                            </Route>
                        </Routes>
                    </div>
                </UnauthorizedLogoutInterceptor>
            </SnackbarProvider>
        </ThemeProvider>
    );
}

export default App;
