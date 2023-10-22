/* eslint-disable @typescript-eslint/no-unused-vars */
import Button from '../../Components/Button/Button';
import { LoginState } from '../../Models/LoginState';
import './Login.css';
import { useEffect, useState } from 'react';
import useAuth from '../../Hooks/useAuth';
import { ErrorMessage, Field, Form, Formik } from 'formik';
import * as Yup from 'yup';
import { PATHS } from '../../utils/consts';
import { useLocation } from 'react-router-dom';
import Snackbar from '@mui/material/Snackbar';
import Stack from '@mui/material/Stack';
import MuiAlert, { AlertProps } from '@mui/material/Alert';
import * as React from 'react';

// eslint-disable-next-line prefer-arrow-callback
const Alert = React.forwardRef<HTMLDivElement, AlertProps>(function Alert(
    props,
    ref
) {
    return <MuiAlert elevation={6} ref={ref} variant="filled" {...props} />;
});

const validationSchema = Yup.object().shape({
    Pesel: Yup.string()
        .matches(/^[0-9]{11}$/, 'PESEL musi zawierać 11 cyfr')
        .required('Pole wymagane'),
    Password: Yup.string()
        .min(8, 'Hasło musi mieć przynajmniej 8 znaków')
        .required('Pole wymagane'),
});

const Login = () => {
    const { Login } = useAuth();
    const location = useLocation();
    const searchParams = new URLSearchParams(location.search);
    const fromSource = searchParams.get('from') === 'register';
    const [errorMessage, setErrorMessage] = useState('');
    const [open, setOpen] = useState(false);

    const handleSubmit = async (values: LoginState) => {
        const response = await Login(values);

        if (response.errorMessage) {
            setErrorMessage(response.errorMessage);
        }
    };

    useEffect(() => {
        setOpen(fromSource);
    }, []);

    const handleClose = (
        event?: React.SyntheticEvent | Event,
        reason?: string
    ) => {
        if (reason === 'clickaway') {
            return;
        }
        setOpen(false);
    };

    return (
        <>
            {fromSource ? (
                <Stack spacing={2} sx={{ width: '100%' }}>
                    <Snackbar
                        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
                        open={open}
                        autoHideDuration={6000}
                        onClose={handleClose}
                    >
                        <Alert
                            onClose={handleClose}
                            severity="success"
                            sx={{ width: '100%' }}
                        >
                            Zarejestrowano pomyślnie
                        </Alert>
                    </Snackbar>
                </Stack>
            ) : null}
            <Formik
                initialValues={{ Pesel: '', Password: '' }}
                validationSchema={validationSchema}
                onSubmit={(values: LoginState) => handleSubmit(values)}
            >
                <Form>
                    <div className="form-container">
                        <h1 className="login-header">Logowanie</h1>
                        <div className="input-div">
                            <div className="Pesel">
                                <label htmlFor="Pesel">PESEL:</label>
                                <Field
                                    type="text"
                                    name="Pesel"
                                    className="input-text"
                                />
                                <ErrorMessage
                                    name="Pesel"
                                    component="div"
                                    className="error-message"
                                />
                            </div>
                            <div className="Password">
                                <label htmlFor="Password">Hasło:</label>
                                <Field
                                    type="password"
                                    name="Password"
                                    className="input-text"
                                />
                                <ErrorMessage
                                    name="Password"
                                    component="div"
                                    className="error-message"
                                />
                            </div>
                            {errorMessage && (
                                <div className="error-message">
                                    {errorMessage}
                                </div>
                            )}
                            <div className="login-buttons-div">
                                <Button
                                    text="Rejestracja"
                                    className="btn1 registerButton"
                                    link={PATHS.Register}
                                    fontWeight={100}
                                />
                                <Button
                                    text="Zaloguj się"
                                    className="btn1 submitButton"
                                    fontWeight={100}
                                />
                            </div>
                            <a
                                className="password-recovery"
                                href={PATHS.RecoveryPassword}
                            >
                                Zapomniałeś hasło?
                            </a>
                        </div>
                    </div>
                </Form>
            </Formik>
        </>
    );
};

export default Login;
