/* eslint-disable @typescript-eslint/no-unused-vars */
import Button from '../../Components/Button/Button';
import { useState } from 'react';
import { ErrorMessage, Field, Form, Formik } from 'formik';
import * as Yup from 'yup';
import { PATHS } from '../../utils/consts';
import './CreateVoting.css';

const validationSchema = Yup.object().shape({
    VotingType: Yup.string()
        .required('Pole wymagane')
        .oneOf(
            ['parliamentary', 'presidential'],
            'Typ wyborów musi zostać wybrany'
        ),
    VotingTitle: Yup.string()
        .min(3, 'Tytuł powinien zawierać przynajmniej trzy litery')
        .required('Pole wymagane'),
    VotingDescription: Yup.string()
        .min(10, 'Opis powinien być dłuższy')
        .required('Pole wymagane'),
});

const CreateVoting = () => {
    // eslint-disable-next-line @typescript-eslint/no-empty-function
    const handleSubmit = async () => {};

    const [errorMessage] = useState('');
    return (
        <Formik
            initialValues={{
                VotingTitle: '',
                VotingType: 'default',
                VotingDescription: '',
                VotingMgmtPerson: 'default',
            }}
            validationSchema={validationSchema}
            onSubmit={() => handleSubmit()}
        >
            <div className="form-container">
                <Form>
                    <h1 className="createVoting-header">Stwórz głosowanie</h1>
                    <div className="input-div">
                        <div className="VotingType">
                            <label htmlFor="VotingType">Typ wyborów:</label>
                            <Field
                                type="text"
                                name="VotingType"
                                className="input-text"
                                as="select"
                            >
                                <option value="default" disabled hidden>
                                    Wybierz opcję
                                </option>
                                <option value="presidential">
                                    Prezydenckie (większość absolutna)
                                </option>
                                <option value="parliamentary">
                                    Sejmowe (większość zwykła/absolutna)
                                </option>
                            </Field>
                            <ErrorMessage
                                name="VotingType"
                                component="div"
                                className="error-message"
                            />
                        </div>
                        <div className="VotingTitle">
                            <label htmlFor="VotingTitle">Tytuł:</label>
                            <Field
                                type="text"
                                name="VotingTitle"
                                className="input-text"
                            />
                            <ErrorMessage
                                name="VotingTitle"
                                component="div"
                                className="error-message"
                            />
                        </div>
                        <div className="VotingDescription">
                            <label htmlFor="VotingDescription">Opis:</label>
                            <Field
                                name="VotingDescription"
                                className="input-text textarea"
                                as="textarea"
                            />
                            <ErrorMessage
                                name="VotingDescription"
                                component="div"
                                className="error-message"
                            />
                        </div>
                        <div className="VotingMgmtPerson">
                            <label htmlFor="VotingMgmtPerson">
                                Osoba zarządzająca:
                            </label>
                            <Field
                                type="text"
                                name="VotingMgmtPerson"
                                className="input-text"
                                as="select"
                            >
                                <option value="default" disabled hidden>
                                    Jarek tu zarządza
                                </option>
                            </Field>
                            <ErrorMessage
                                name="VotingMgmtPerson"
                                component="div"
                                className="error-message"
                            />
                        </div>

                        {errorMessage && (
                            <div className="error-message">{errorMessage}</div>
                        )}
                        <div className="createVoting-buttons-div">
                            <Button
                                text="Wstecz"
                                className="btn1 registerButton"
                                link={PATHS.Register}
                                fontWeight={100}
                            />
                            <Button
                                text="Stwórz"
                                className="btn1 submitButton"
                                fontWeight={100}
                            />
                        </div>
                    </div>
                </Form>
            </div>
        </Formik>
    );
};

export default CreateVoting;
