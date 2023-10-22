import { PATHS } from '../../utils/consts';
import { Navigate, Outlet, useNavigate } from 'react-router-dom';
import useStore from '../../Zustand/useStore';
import { IVotesData } from '../../Models/responses/IVotesData';
import AuthService from '../../Services/AuthService';

const RightsVoteValidity = () => {
    const { vote } = useStore();
    const navigate = useNavigate();

    const a = vote as IVotesData;
    if (vote == null && vote == undefined) {
        navigate(PATHS.UserHome);
    } else if (a?.statusNr == 2 || a?.isVoted || a?.statusNr == 0) {
        navigate(PATHS.UserHome);
    }
    const { checkTokenValidity } = AuthService();
    const log = checkTokenValidity();
    return log ? <Outlet /> : <Navigate to={PATHS.Login} />;
};

export default RightsVoteValidity;
