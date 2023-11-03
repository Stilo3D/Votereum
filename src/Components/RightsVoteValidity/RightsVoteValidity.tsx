import { PATHS } from '../../utils/consts';
import { Navigate, Outlet, useNavigate } from 'react-router-dom';
import useStore from '../../Zustand/useStore';
import { IVotingData } from '../../Models/responses/IVotingData';
import AuthService from '../../Services/AuthService';

const RightsVoteValidity = () => {
    const { vote } = useStore();
    const navigate = useNavigate();

    const a = vote as IVotingData;
    if (vote == null && vote == undefined) {
        navigate(PATHS.UserHome);
    } else if (a?.statusId == 2 || a?.isVoted || a?.statusId == 0) {
        navigate(PATHS.UserHome);
    }
    const { checkTokenValidity } = AuthService();
    const log = checkTokenValidity();
    return log ? <Outlet /> : <Navigate to={PATHS.Login} />;
};

export default RightsVoteValidity;
