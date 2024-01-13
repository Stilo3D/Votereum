/* eslint-disable no-unused-vars */
import { ErrorMessage, Field, Form, Formik } from 'formik';
import React, { useEffect } from 'react';
import './Reset-Password.css';
import Button from '../../Components/Button/Button';
import { useNavigate } from 'react-router-dom';
import {
    ChangeState,
    ValidState,
    initialValuesChange,
    initialValuesValid,
    validationSchemaChange,
    validationSchemaValid,
} from './formik-states';
import useAuth from '../../Hooks/useAuth';
import { PATHS } from '../../utils/consts';
import { set } from 'date-fns';

const ResetPassword: React.FC = () => {
    // eslint-disable-next-line no-unused-vars
    const [errorMessage, setErrorMessage] = React.useState('');
    // eslint-disable-next-line no-unused-vars
    const [isValid, setIsValid] = React.useState(false);
    const [userId, setUserId] = React.useState('');
    const { ValidReset, ChangePassword } = useAuth();
    const navigate = useNavigate();

    const handleValidSubmit = async (values: ValidState) => {
        setErrorMessage('');
        const response = await ValidReset(values);
        if (response.succeed) {
            setIsValid(true);
            setUserId(response.data as string);
        } else setErrorMessage(response.message);
    };

    const handleResetSubmit = async (values: ChangeState) => {
        setErrorMessage('');
        values.UserId = parseInt(userId);
        const response = await ChangePassword(values);
        if (response.succeed) navigate(PATHS.Login);
        else setErrorMessage(response.message);
    };
    return (
        <div className="reset-main-container">
            <h1 className="reset-password-h1">Resetowanie hasła</h1>
            {!isValid ? (
                <div className="valid-container">
                    <Formik
                        initialValues={initialValuesValid}
                        validationSchema={validationSchemaValid}
                        onSubmit={(values: ValidState) =>
                            handleValidSubmit(values)
                        }
                        enableReinitialize
                    >
                        {() => {
                            return (
                                <div className="form-container">
                                    <Form>
                                        <h2 className="reset-password-h2">
                                            Weryfikacja
                                        </h2>
                                        <div className="input-div">
                                            <label htmlFor="Pesel">
                                                PESEL:
                                            </label>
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

                                            <label htmlFor="IDCardNumber">
                                                NR DOWODU OSOBISTEGO:
                                            </label>
                                            <Field
                                                type="text"
                                                name="IDCardNumber"
                                                className="input-text"
                                            />
                                            <ErrorMessage
                                                name="IDCardNumber"
                                                component="div"
                                                className="error-message"
                                            />

                                            {errorMessage && (
                                                <div className="error-message">
                                                    {errorMessage}
                                                </div>
                                            )}
                                        </div>
                                        <div className="submit-buttons-div">
                                            <Button
                                                type="submit"
                                                text="Potwierdź"
                                                className="btn1 submitButton"
                                                fontWeight={100}
                                            />
                                        </div>
                                    </Form>
                                </div>
                            );
                        }}
                    </Formik>
                </div>
            ) : (
                <div className="reset-container">
                    <Formik
                        initialValues={initialValuesChange}
                        validationSchema={validationSchemaChange}
                        onSubmit={(values: ChangeState) =>
                            handleResetSubmit(values)
                        }
                        enableReinitialize
                    >
                        {() => {
                            return (
                                <div className="form-container">
                                    <Form>
                                        <div className="input-div">
                                            <h2 className="reset-password-h2">
                                                Ustaw nowe hasło
                                            </h2>
                                            <label htmlFor="Password">
                                                NOWE HASŁO:
                                            </label>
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
                                            <label htmlFor="RePassword">
                                                POWTÓRZ HASŁO:
                                            </label>
                                            <Field
                                                type="password"
                                                name="RePassword"
                                                className="input-text"
                                            />
                                            <ErrorMessage
                                                name="RePassword"
                                                component="div"
                                                className="error-message"
                                            />

                                            {errorMessage && (
                                                <div className="error-message">
                                                    {errorMessage}
                                                </div>
                                            )}
                                        </div>
                                        <div className="submit-buttons-div">
                                            <Button
                                                type="submit"
                                                text="Potwierdź"
                                                className="btn1 submitButton"
                                                fontWeight={100}
                                            />
                                        </div>
                                    </Form>
                                </div>
                            );
                        }}
                    </Formik>
                </div>
            )}
        </div>
    );
};

export default ResetPassword;
