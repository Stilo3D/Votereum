/* eslint-disable no-unused-vars */
import { useEffect, useState } from 'react';
import { ISessionData } from '../../Models/responses/ISessionData';
import NotStarted from './NotStarted/NotStarted';
import useSessions from '../../Hooks/useSessions';
import { useNavigate } from 'react-router-dom';
import { KEYS } from '../../utils/consts';
import { useQuery } from 'react-query';
import Active from './Active/Active';
import './Envoys-Dashboard.css';

const EnvoysDashboard = () => {
    const [session, setSession] = useState<ISessionData>();
    const { getCurrentSession } = useSessions();
    const [statusId, setStatusId] = useState<number>(0);
    const navigate = useNavigate();
    const { data: sessionData } = useQuery(
        KEYS.EnvoysDashboard,
        async () => await getCurrentSession(),
        {
            refetchInterval: 2000,
        }
    );
    useEffect(() => {
        if (sessionData?.succeed && sessionData !== undefined) {
            const data = JSON.stringify(sessionData?.data);
            const sessionsData = JSON.parse(data);
            const session: ISessionData = sessionsData;
            setSession(session);
        }
    }, [sessionData]);

    useEffect(() => {
        if (sessionData && session?.statusId !== statusId) {
            setStatusId(session?.statusId || 0);
            navigate(0);
        }
    }, [statusId]);

    return (
        <div className="session-dashboard-container">
            <div className="session-info-container">
                <h1>{session?.name}</h1>
                <p>{session?.description}</p>
            </div>
            <div className="session-container">
                {session?.statusId == 1 || session?.statusId == 2 ? (
                    <NotStarted {...session} />
                ) : (
                    session?.statusId == 3 &&
                    (session.userIsPresent ? (
                        <Active {...session} />
                    ) : (
                        <div className="access-denied-text">
                            Nie bierzesz udziału w posiedzeniu!
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};
export default EnvoysDashboard;
