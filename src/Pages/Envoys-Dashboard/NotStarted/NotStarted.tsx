import React from 'react';
import { ISessionData } from '../../../Models/responses/ISessionData';
import './NotStarted.css';
import Button from '../../../Components/Button/Button';
import useSessions from '../../../Hooks/useSessions';
import { useSnackbar } from '../../../Hooks/useSnackbar';

// eslint-disable-next-line no-unused-vars
const NotStarted = (session: ISessionData) => {
    const { confirmPresence } = useSessions();
    const showSnackbar = useSnackbar();
    const ConfirmPresence = async () => {
        const response = await confirmPresence(session.id);
        if (response.succeed) {
            showSnackbar('Twoja obecność została zgłoszona', 'success');
        } else {
            showSnackbar('Nie można potwierdzić obecności', 'error');
        }
    };

    return (
        <div className="not-started-envoys-container">
            <div className="info-envoy">
                <p className="txt">
                    Bedąc posłem masz obowiązek uczestniczyć w obradach
                </p>
                <p className="txt">
                    Powierdzenie obecności musi być dokonane w trakcie
                    sprawdzania obecności przez marszałka
                </p>
                <p className="txt">
                    Kliknięcie przycisku jest możliwe dopóki nie jest aktywne
                    posiedzenie
                </p>
            </div>
            <div className="confirmPresence">
                <Button
                    className="presence-envoy"
                    onClick={ConfirmPresence}
                    text="Potwierdzam obecność"
                />
            </div>
        </div>
    );
};

export default NotStarted;
