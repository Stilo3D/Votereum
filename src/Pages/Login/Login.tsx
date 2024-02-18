/* eslint-disable @typescript-eslint/no-unused-vars */
import Button from '../../Components/Button/Button';
import { LoginState } from '../../Models/LoginState';
import './Login.css';
import { useState } from 'react';
import useAuth from '../../Hooks/useAuth';
import { ErrorMessage, Field, Form, Formik } from 'formik';
import * as Yup from 'yup';
import { PATHS } from '../../utils/consts';
import * as React from 'react';
import { useSnackbar } from '../../Hooks/useSnackbar';
import { Link } from 'react-router-dom';

const validationSchema = Yup.object().shape({
    Pesel: Yup.string()
        .matches(/^[0-9]{11}$/, 'PESEL musi zawierać 11 cyfr')
        .required('Pole wymagane'),
    Password: Yup.string().required('Pole wymagane'),
});

const Login = () => {
    const { Login } = useAuth();
    const [errorMessage, setErrorMessage] = useState('');
    const showSnackbar = useSnackbar();

    const handleSubmit = async (values: LoginState) => {
        const response = await Login(values);

        if (response.message) {
            setErrorMessage(response.message);
            showSnackbar(response.message, 'error');
        }
    };

    return (
        <>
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
                                    type="submit"
                                    text="Zaloguj się"
                                    className="btn1 submitButton"
                                    fontWeight={100}
                                />
                            </div>
                            <Link
                                className="password-recovery"
                                to={PATHS.ResetPassword}
                            >
                                Zapomniałeś hasła?
                            </Link>
                        </div>
                    </div>
                </Form>
            </Formik>
        </>
    );
};

export default Login;
