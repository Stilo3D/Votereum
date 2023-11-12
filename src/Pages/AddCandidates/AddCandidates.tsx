/* eslint-disable @typescript-eslint/no-unused-vars */
import Button from '../../Components/Button/Button';
import { useEffect, useState } from 'react';
import { ErrorMessage, Field, Form, Formik } from 'formik';
import * as Yup from 'yup';
import { PATHS } from '../../utils/consts';
import './AddCandidates.css';
import { CreateVotingState } from '../../Models/CreateVotingState';
import putData from '../../Hooks/putData';
import useData from '../../Hooks/useData';
import { IUsersPartData } from '../../Models/responses/IUsersPartData';
import { useNavigate } from 'react-router-dom';
import Loader from '../../Hooks/Loader';
import { useSnackbar } from '../../Hooks/useSnackbar';
import useStore from '../../Zustand/useStore';

const validationSchema = Yup.object().shape({
    VotingType: Yup.string()
        .required('Pole wymagane')
        .oneOf(['2', '3', '1'], 'Typ wyborów musi zostać wybrany'),
    VotingTitle: Yup.string()
        .min(3, 'Tytuł powinien zawierać przynajmniej trzy litery')
        .required('Pole wymagane'),
    VotingDescription: Yup.string()
        .min(10, 'Opis powinien być dłuższy')
        .required('Pole wymagane'),
});

const AddCandidates = () => {
    const { createVoting } = putData();
    const Navigate = useNavigate();
    const { getManagementPeople } = useData();
    const [managePeople, setManagePeople] = useState<IUsersPartData[]>([]);
    const [errorMessage, setErrorMessage] = useState('');
    const showSnackbar = useSnackbar();
    const { isLoading, setIsLoading } = useStore();

    const handleSubmit = async (values: CreateVotingState) => {
        setIsLoading(true);
        const response = await createVoting(values);
        if (response.succeed) {
            Navigate(PATHS.UserHome);
            showSnackbar('Głosowanie zostało utworzone', 'success');
        } else {
            showSnackbar('Wystąpił nieoczekiwany błąd', 'error');
        }
        if (response.errorMessage) {
            setErrorMessage(response.errorMessage);
        }
        setIsLoading(false);
    };
    useEffect(() => {
        const getManagePeople = async () => {
            const response = await getManagementPeople();
            const data = JSON.stringify(response.data);
            const managePeopleData = JSON.parse(data);
            const users: IUsersPartData[] = managePeopleData.users;
            setManagePeople(users);
        };
        getManagePeople();
    }, []);

    return (
        <div>
            {isLoading ? (
                <Loader message="Proszę czekać, trwa dodawanie głosowania" />
            ) : (
                <Formik
                    initialValues={{
                        VotingTitle: '',
                        VotingType: 0,
                        VotingDescription: '',
                        VotingMgmtPerson: 0,
                    }}
                    validationSchema={validationSchema}
                    onSubmit={(values: CreateVotingState) =>
                        handleSubmit(values)
                    }
                >
                    <div className="form-container">
                        <Form>
                            <h1 className="createVoting-header">
                                Stwórz głosowanie
                            </h1>
                            <div className="input-div">
                                <div className="VotingType">
                                    <label htmlFor="VotingType">
                                        Typ wyborów:
                                    </label>
                                    <Field
                                        type="text"
                                        name="VotingType"
                                        className="input-text"
                                        as="select"
                                    >
                                        <option value="0" disabled hidden>
                                            Wybierz opcję
                                        </option>
                                        <option value="1">
                                            Prezydenckie (większość absolutna)
                                        </option>
                                        <option value="80">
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
                                    <label htmlFor="VotingDescription">
                                        Opis:
                                    </label>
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
                                        <option value="0" disabled hidden>
                                            Wybierz opcję
                                        </option>
                                        {managePeople && managePeople.length > 0
                                            ? managePeople?.map((user) => (
                                                  <option
                                                      value={user.id}
                                                      key={user.id}
                                                  >
                                                      {user.name} {user.surname}
                                                  </option>
                                              ))
                                            : null}
                                    </Field>
                                    <ErrorMessage
                                        name="VotingMgmtPerson"
                                        component="div"
                                        className="error-message"
                                    />
                                </div>

                                {errorMessage && (
                                    <div className="error-message">
                                        {errorMessage}
                                    </div>
                                )}
                                <div className="createVoting-buttons-div">
                                    <Button
                                        text="Wstecz"
                                        className="btn1 registerButton"
                                        link={PATHS.UserHome}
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
            )}
        </div>
    );
};

export default AddCandidates;
