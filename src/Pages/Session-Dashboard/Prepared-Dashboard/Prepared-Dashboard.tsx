import React from 'react';
import Button from '../../../Components/Button/Button';
import useSessions from '../../../Hooks/useSessions';
import { useNavigate } from 'react-router-dom';
import { ISessionData } from '../../../Models/responses/ISessionData';
import './Prepared-Dashboard.css';

const PreparedDashboard = (session: ISessionData) => {
    const navigate = useNavigate();
    const { setSessionStatus } = useSessions();
    const changeStatusClick = async () => {
        const result = window.confirm(
            'Czy na pewno chcesz chcesz rozpocząć sprawdzanie obecności?'
        );
        if (result) {
            const response = await setSessionStatus(session.id, null);
            if (response.succeed) {
                navigate(0);
            }
        }
    };
    return (
        <div className="button-check-presence">
            <Button
                type="button"
                text="Zacznij sprawdzać obecność"
                onClick={() => changeStatusClick()}
                className="btn"
            />
        </div>
    );
};

export default PreparedDashboard;
