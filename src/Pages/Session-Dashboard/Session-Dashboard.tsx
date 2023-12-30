import { useEffect, useState } from 'react';
import useSessions from '../../Hooks/useSessions';
import { ISessionData } from '../../Models/responses/ISessionData';
import './Session-Dashboard.css';
import NotStartedDashboard from './NotStarted-Dashboard/NotStarted-Dashboard';
import { useParams } from 'react-router-dom';
import PreparedDashboard from './Prepared-Dashboard/Prepared-Dashboard';
import PresenceDashboard from './Presence-Dashboard/Presence-Dashboard';

const SessionDashboard = () => {
    const [sessionData, setSessionData] = useState<ISessionData>();
    const { getSession } = useSessions();
    const params = useParams<{ sessionId: string }>();
    useEffect(() => {
        const getSessionData = async (id: number) => {
            const response = await getSession(id);
            if (response.succeed) {
                const data = JSON.stringify(response.data);
                const sessionsData = JSON.parse(data);
                const session: ISessionData = sessionsData;
                setSessionData(session);
            }
        };
        if (params.sessionId != null && params.sessionId != undefined) {
            getSessionData(parseInt(params.sessionId, 10));
        }
    }, []);

    return (
        <div className="session-dashboard-container">
            <div className="session-info-container">
                <h1>{sessionData?.name}</h1>
                <p>{sessionData?.description}</p>
            </div>
            {sessionData?.statusId == 0 ? (
                <div className="session-container">
                    <NotStartedDashboard {...sessionData} />
                </div>
            ) : sessionData?.statusId == 1 ? (
                <PreparedDashboard {...sessionData} />
            ) : (
                sessionData?.statusId == 2 && (
                    <PresenceDashboard {...sessionData} />
                )
            )}
        </div>
    );
};

export default SessionDashboard;
