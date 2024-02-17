/* eslint-disable no-unused-vars */
import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import useStore from '../../Zustand/useStore';
import { useSnackbar } from '../../Hooks/useSnackbar';
import usePutData from '../../Hooks/usePutData';
import Loader from '../../Hooks/Loader';
import { ErrorMessage, Field, Form, Formik } from 'formik';
import Button from '../../Components/Button/Button';
import * as Yup from 'yup';
import './AddEditParliamentVoting.css';
import useSessions from '../../Hooks/useSessions';
import { ICreateParliamentVotingState } from '../../Models/CreateParliamentVotingState';
import { KEYS, PATHS } from '../../utils/consts';
import { ISessionVotingsData } from '../../Models/responses/ISessionVotingsData';
import { useQuery } from 'react-query';
import { ISessionData } from '../../Models/responses/ISessionData';
import AddOptionsToListVoting from '../../Components/AddOptionsToListVoting/AddOptionsToListVoting';

const validationSchema = Yup.object().shape({
    Session: Yup.number().required('Musisz wybrać posiedzenie'),
    VotingType: Yup.number()
        .required('Pole wymagane')
        .oneOf([2, 3, 4], 'Typ głosowania musi zostać wybrany'),
    Order: Yup.number().required('Numer w kolejności jest wymagany'),
    Title: Yup.string()
        .min(3, 'Tytuł powinien zawierać przynajmniej trzy litery')
        .required('Pole wymagane'),
    Description: Yup.string()
        .min(10, 'Opis powinien być dłuższy')
        .required('Pole wymagane'),
});

const AddEditParliamentVoting = () => {
    const Navigate = useNavigate();
    const showSnackbar = useSnackbar();
    const { createParliamentVoting, updateParliamentVoting } = usePutData();
    const { getSessionVoting } = useSessions();
    const { isLoading, setIsLoading, setSessionVote } = useStore();
    const [errorMessage, setErrorMessage] = useState('');
    const [idUpdate, setIdUpdate] = useState(0);
    const [listVotingSelected, setListVotingSelected] = useState(true);
    const [options, setOptions] = useState<string[]>([]);
    const [optionsIncluded, setOptionsIncluded] = useState(false);

    const params = useParams<{ sessionId: string; votingId: string }>();
    const { getSession } = useSessions();
    const { data: sessionData } = useQuery<ISessionData | null>(
        KEYS.PreparedSession,
        () =>
            params.sessionId != null && params.sessionId != undefined
                ? getSession(parseInt(params.sessionId))
                : null
    );
    const [initialValues, setInitialValues] = useState({
        Session: params.sessionId || 0,
        VotingType: 0,
        Order: 0,
        Title: '',
        Description: '',
        OptionsNumber: 0,
    });

    useEffect(() => {
        const getOneSessionVoting = async () => {
            if (params.votingId != null && params.votingId != undefined) {
                const response = await getSessionVoting(
                    parseInt(params.votingId)
                );
                if (response.succeed) {
                    const data = JSON.stringify(response.data);
                    const votesData = JSON.parse(data);
                    const voting: ISessionVotingsData = votesData.session;
                    if (voting)
                        setInitialValues({
                            Session: voting?.sessionId,
                            VotingType: voting?.typeId,
                            Order: voting?.order,
                            Title: voting?.name,
                            Description: voting?.description,
                            OptionsNumber: voting?.optionsNumberToChoose
                                ? voting?.optionsNumberToChoose
                                : 0,
                        });
                    if (voting.listOptions != null) {
                        setOptionsIncluded(true);
                        setOptions(voting.listOptions);
                    }

                    if (voting.listOptions?.length == 0 && voting.typeId == 4)
                        setListVotingSelected(true); //if list is empty then include addition form

                    setSessionVote(voting);
                }
            }
        };
        if (params.votingId != null && params.votingId != undefined) {
            setIdUpdate(parseInt(params.votingId));
            getOneSessionVoting();
        } else {
            setIdUpdate(0);
        }
    }, []);

    const handleSubmit = async (values: ICreateParliamentVotingState) => {
        setIsLoading(true);
        let response;
        if (idUpdate == 0)
            response =
                values.VotingType == 4
                    ? await createParliamentVoting({
                          ...values,
                          ListOptions: options,
                      })
                    : await createParliamentVoting(values);
        else {
            values.IdUpdate = idUpdate;
            response =
                values.VotingType == 4
                    ? await updateParliamentVoting({
                          ...values,
                          ListOptions: options,
                      })
                    : await updateParliamentVoting(values);
        }

        if (response.succeed) {
            Navigate(PATHS.SessionDashboard + params.sessionId);
            showSnackbar(response.message || '', 'success');
        } else
            showSnackbar(
                response.message || 'Wystąpił nieoczekiwany błąd',
                'error'
            );

        if (response.message) setErrorMessage(response.message);
        setIsLoading(false);
    };

    const handleAddOption = (optionName: string) => {
        setOptions([...options, optionName]);
    };
    const handleRemoveOption = (optionNr: number) => {
        const updatedOptions = [...options];
        updatedOptions.splice(optionNr, 1);
        setOptions(updatedOptions);
    };

    return (
        <div>
            {isLoading ? (
                <Loader
                    message={
                        'Proszę czekać, trwa ' +
                        (idUpdate == 0 ? 'dodawanie ' : 'aktulizacja ') +
                        'głosowania'
                    }
                />
            ) : (
                <Formik
                    initialValues={initialValues}
                    validationSchema={validationSchema}
                    onSubmit={(values: ICreateParliamentVotingState) =>
                        handleSubmit(values)
                    }
                    enableReinitialize
                >
                    {() => {
                        return (
                            <div className="form-container">
                                <Form>
                                    <h1 className="createParliamentVoting-header">
                                        {idUpdate == 0
                                            ? 'Stwórz głosowanie dla posiedzenia sejmowego'
                                            : 'Edytuj głosowanie dla posiedzenia sejmowego'}
                                    </h1>
                                    <div className="input-div">
                                        <div className="ParliamentVotingCombobox">
                                            <label htmlFor="Session">
                                                Posiedzenie:
                                            </label>
                                            <Field
                                                type="number"
                                                name="Session"
                                                className="input-text"
                                                as="select"
                                                disabled={
                                                    params.sessionId != null
                                                        ? true
                                                        : false
                                                }
                                            >
                                                <option value={sessionData?.id}>
                                                    {sessionData?.name}
                                                </option>
                                            </Field>
                                            <ErrorMessage
                                                name="Session"
                                                component="div"
                                                className="error-message"
                                            />
                                        </div>
                                        <div className="ParliamentVotingCombobox">
                                            <label htmlFor="VotingType">
                                                Typ:
                                            </label>
                                            <Field
                                                type="number"
                                                name="VotingType"
                                                className="input-text"
                                                as="select"
                                                disabled={idUpdate != 0}
                                            >
                                                <option
                                                    value={0}
                                                    disabled
                                                    hidden
                                                >
                                                    Wybierz opcję
                                                </option>
                                                <option
                                                    value={2}
                                                    onClick={() =>
                                                        setListVotingSelected(
                                                            false
                                                        )
                                                    }
                                                >
                                                    Większość bezwgledna
                                                </option>
                                                <option
                                                    value={3}
                                                    onClick={() =>
                                                        setListVotingSelected(
                                                            false
                                                        )
                                                    }
                                                >
                                                    Większosć wzgledna
                                                </option>
                                                <option
                                                    value={4}
                                                    onClick={() =>
                                                        setListVotingSelected(
                                                            true
                                                        )
                                                    }
                                                >
                                                    Głosowanie na listę
                                                </option>
                                            </Field>
                                            <ErrorMessage
                                                name="VotingType"
                                                component="div"
                                                className="error-message"
                                            />
                                            {listVotingSelected && (
                                                <>
                                                    <AddOptionsToListVoting
                                                        onAddOption={
                                                            handleAddOption
                                                        }
                                                        onRemoveOption={
                                                            handleRemoveOption
                                                        }
                                                    />
                                                    <label htmlFor="VotingType">
                                                        Liczba opcji do wyboru:
                                                    </label>
                                                    <Field
                                                        type="number"
                                                        name="OptionsNumber"
                                                        className="input-text"
                                                    />
                                                    <ErrorMessage
                                                        name="OptionsNumber"
                                                        component="div"
                                                        className="error-message"
                                                    />
                                                </>
                                            )}
                                            {optionsIncluded &&
                                                !listVotingSelected &&
                                                //situation when user opens list voting form and the list is NOT empty
                                                options.map((option, index) => (
                                                    <div
                                                        key={index}
                                                        className="VotingType"
                                                    >
                                                        <label
                                                            htmlFor={`Candidates[${index}]`}
                                                            className="smallLabel-option"
                                                        >
                                                            Opcja {index + 1}:
                                                        </label>
                                                        <Field
                                                            type="text"
                                                            value={option}
                                                            name={`Options[${index}]`}
                                                            className="input-text"
                                                            disabled
                                                        />
                                                    </div>
                                                ))}

                                            {optionsIncluded &&
                                                !listVotingSelected && (
                                                    <>
                                                        <label htmlFor="VotingType">
                                                            Liczba opcji do
                                                            wyboru:
                                                        </label>
                                                        <Field
                                                            type="number"
                                                            name="OptionsNumber"
                                                            className="input-text"
                                                            disabled
                                                        />
                                                    </>
                                                )}
                                        </div>
                                        <div className="ParliamentVotingField">
                                            <label htmlFor="Order">
                                                Kolejność:
                                                {idUpdate == 0 ? (
                                                    <div className="small-info">
                                                        W przypadku, gdy numer w
                                                        kolejności dla
                                                        posiedzenia istnieje
                                                        wszystkie kolejne i
                                                        równy zostana
                                                        przesunięte o 1
                                                    </div>
                                                ) : (
                                                    <div className="small-info">
                                                        W przypadku zmiany
                                                        kolejności, głosowania
                                                        zamieniają swoją
                                                        kolejność
                                                    </div>
                                                )}
                                            </label>
                                            <Field
                                                type="number"
                                                name="Order"
                                                className="input-text"
                                            />
                                            <ErrorMessage
                                                name="Order"
                                                component="div"
                                                className="error-message"
                                            />
                                        </div>
                                        <div className="ParliamentVotingField">
                                            <label htmlFor="Title">
                                                Tytuł:
                                            </label>
                                            <Field
                                                type="text"
                                                name="Title"
                                                className="input-text"
                                            />
                                            <ErrorMessage
                                                name="Title"
                                                component="div"
                                                className="error-message"
                                            />
                                        </div>
                                        <div className="ParliamentVotingBigField">
                                            <label htmlFor="Description">
                                                Opis:
                                            </label>
                                            <Field
                                                name="Description"
                                                className="input-text textarea"
                                                as="textarea"
                                            />
                                            <ErrorMessage
                                                name="Description"
                                                component="div"
                                                className="error-message"
                                            />
                                        </div>

                                        {errorMessage && (
                                            <div className="error-message">
                                                {errorMessage}
                                            </div>
                                        )}
                                        <div className="createParliamentVoting-buttons-div">
                                            <Button
                                                text="Wstecz"
                                                className="btn1 registerButton"
                                                onClick={() => Navigate(-1)}
                                                fontWeight={100}
                                            />
                                            <Button
                                                type="submit"
                                                text={
                                                    idUpdate == 0
                                                        ? 'Stwórz'
                                                        : 'Zapisz'
                                                }
                                                className="btn1 submitButton"
                                                fontWeight={100}
                                            />
                                        </div>
                                    </div>
                                </Form>
                            </div>
                        );
                    }}
                </Formik>
            )}
        </div>
    );
};

export default AddEditParliamentVoting;
