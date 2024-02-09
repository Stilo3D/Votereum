import useSessions from '../../Hooks/useSessions';
import { ISessionData } from '../../Models/responses/ISessionData';
import './Session-Dashboard.css';
import NotActiveDashboard from './NotActive-Dashboard/NotActive-Dashboard';
import { useParams } from 'react-router-dom';
import PreparedDashboard from './Prepared-Dashboard/Prepared-Dashboard';
import PresenceDashboard from './Presence-Dashboard/Presence-Dashboard';
import { useQuery } from 'react-query';
import { KEYS } from '../../utils/consts';
import ActiveDashboard from './Active-Dashboard/Active-Dashboard';
import ClosedDashboard from './Closed-Dashboard/Closed-Dashboard';

const SessionDashboard = () => {
    const { getSession } = useSessions();
    const { data: sessionData } = useQuery<ISessionData | null>(
        KEYS.PreparedSession,
        () =>
            params.sessionId != null && params.sessionId != undefined
                ? getSession(parseInt(params.sessionId))
                : null
    );
    const params = useParams<{ sessionId: string }>();

    return (
        <div className="session-dashboard-container">
            <div className="session-info-container">
                <h1>{sessionData?.name}</h1>
                <p>{sessionData?.description}</p>
            </div>
            <div className="session-container">
                {sessionData?.statusId == 0 || sessionData?.statusId == 4 ? (
                    <NotActiveDashboard {...sessionData} />
                ) : sessionData?.statusId == 1 ? (
                    <PreparedDashboard {...sessionData} />
                ) : sessionData?.statusId == 2 ? (
                    <PresenceDashboard {...sessionData} />
                ) : sessionData?.statusId == 3 ? (
                    <ActiveDashboard {...sessionData} />
                ) : (
                    sessionData?.statusId == 5 && (
                        <ClosedDashboard {...sessionData} />
                    )
                )}
            </div>
        </div>
    );
};

export default SessionDashboard;
