import { useState } from 'react';
import * as React from 'react';
import Button from '../../Components/Button/Button';
import useAuth from '../../Hooks/useAuth';
import { RegisterState } from '../../Models/RegisterState';
import { ErrorMessage, Field, Form, Formik } from 'formik';
import * as Yup from 'yup';
import './Register.css';
import { PATHS } from '../../utils/consts';
import { useSnackbar } from '../../Hooks/useSnackbar';

const validationSchema = Yup.object().shape({
    Name: Yup.string()
        .min(3, 'Imię powinno zawierać przynajmniej trzy litery')
        .required('Pole wymagane'),
    Surname: Yup.string()
        .min(3, 'Nazwisko powinno zawierać przynajmniej trzy litery')
        .required('Pole wymagane'),
    IDCardNumber: Yup.string()
        .matches(
            /^[A-Z]{3}(?:\s?\d{6})$/,
            'Podany numer dowodu jest nieprawidłowy'
        )
        .required('Pole wymagane'),
    Pesel: Yup.string()
        .matches(/^[0-9]{11}$/, 'PESEL musi zawierać 11 cyfr')
        .required('Pole wymagane')
        .test(
            'is-adult',
            'Aby być uprawnionym do głosowania powinieneś skończyć 18 lat',
            (value) => {
                const after2000: number = +value.substring(2, 4);

                if (after2000 - 20 > 0)
                    //user born after 2000
                    return (
                        +new Date().getFullYear().toString().slice(-2) -
                            +value.substring(0, 2) >=
                        18
                    );
                return true;
            }
        ),
    Password: Yup.string()
        .min(8, 'Hasło musi mieć przynajmniej 8 znaków')
        .required('Pole wymagane'),
    RePassword: Yup.string()
        .oneOf([Yup.ref('Password')], 'Hasła muszą być takie same')
        .required('Pole wymagane'),
});

export const Register = () => {
    const [errorMessage, setErrorMessage] = useState('');
    const { Register } = useAuth();
    const showSnackbar = useSnackbar();
    const handleSubmit = async (values: RegisterState) => {
        const response = await Register(values);
        if (response.succeed) {
            showSnackbar('Zarejestrowano pomyślnie', 'success');
        } else {
            showSnackbar(response.message || 'Wystąpił błąd', 'error');
        }
        if (response.message) {
            setErrorMessage(response.message);
        }
    };

    return (
        <>
            <Formik
                initialValues={{
                    Name: '',
                    Surname: '',
                    Pesel: '',
                    IDCardNumber: '',
                    Password: '',
                    RePassword: '',
                }}
                validationSchema={validationSchema}
                onSubmit={(values: RegisterState) => handleSubmit(values)}
            >
                <Form>
                    <div className="form-container">
                        <h1 className="register-header">Rejestracja</h1>

                        <div className="input-div">
                            <div className="Name">
                                <label htmlFor="Name">Imię:</label>
                                <Field
                                    type="text"
                                    name="Name"
                                    className="input-text"
                                />
                                <ErrorMessage
                                    name="Name"
                                    component="div"
                                    className="error-message"
                                />
                            </div>
                            <div className="Surname">
                                <label htmlFor="Surname">Nazwisko:</label>
                                <Field
                                    type="text"
                                    name="Surname"
                                    className="input-text"
                                />
                                <ErrorMessage
                                    name="Surname"
                                    component="div"
                                    className="error-message"
                                />
                            </div>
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
                            <div className="IDCardNumber">
                                <label htmlFor="IDCardNumber">
                                    Numer dowodu:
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
                            <div className="RePassword">
                                <label htmlFor="RePassword">
                                    Powtórz hasło:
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
                            </div>
                            {errorMessage && (
                                <div className="error-message">
                                    {errorMessage}
                                </div>
                            )}
                            <div className="buttons-div">
                                <Button
                                    text="Logowanie"
                                    fontWeight={100}
                                    className="btn1 loginButton"
                                    link={PATHS.Login}
                                />
                                <Button
                                    type="submit"
                                    fontWeight={100}
                                    text="Zarejestruj się"
                                    className="btn1 submitButton"
                                />
                            </div>
                        </div>
                    </div>
                </Form>
            </Formik>
        </>
    );
};
export default Register;
