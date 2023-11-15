import { useEffect, useState } from 'react';
import useSessions from '../../Hooks/useSessions';
import { ISessionData } from '../../Models/responses/ISessionData';
import './Session-Dashboard.css';
import NotStartedDashboard from './NotStarted-Dashboard/NotStarted-Dashboard';

const SessionDashboard = () => {
    const [sessionData, setSessionData] = useState<ISessionData>();
    const { getSession } = useSessions();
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
        getSessionData(1);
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
            ) : (
                sessionData?.statusId == 1
            )}
        </div>
    );
};

export default SessionDashboard;
