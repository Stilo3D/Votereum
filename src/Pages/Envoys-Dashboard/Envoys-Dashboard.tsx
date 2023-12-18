import { useEffect, useState } from 'react';
import { ISessionData } from '../../Models/responses/ISessionData';
import NotStarted from './NotStarted/NotStarted';
import useSessions from '../../Hooks/useSessions';
import { useNavigate } from 'react-router-dom';

const EnvoysDashboard = () => {
    const [sessionData, setSessionData] = useState<ISessionData>();
    const { getActualSession } = useSessions();
    const navigate = useNavigate();
    useEffect(() => {
        const getActualSessionData = async () => {
            const response = await getActualSession();
            if (response.succeed) {
                const data = JSON.stringify(response.data);
                const sessionsData = JSON.parse(data);
                const session: ISessionData = sessionsData;
                setSessionData(session);
            }
        };
        getActualSessionData();
        const intervalId = setInterval(() => {
            getActualSessionData();
        }, 2000);
        return () => clearInterval(intervalId);
    }, []);

    useEffect(() => {
        navigate(0);
    }, [sessionData?.id]);

    return (
        <div className="session-dashboard-container">
            <div className="session-info-container">
                <h1>{sessionData?.name}</h1>
                <p>{sessionData?.description}</p>
            </div>
            {sessionData?.statusId == 1 || sessionData?.statusId == 2 ? (
                <div className="session-container">
                    <NotStarted {...sessionData} />
                </div>
            ) : (
                sessionData?.statusId == 1
            )}
        </div>
    );
};
export default EnvoysDashboard;
