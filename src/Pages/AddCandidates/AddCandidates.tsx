/* eslint-disable no-unused-vars */
/* eslint-disable @typescript-eslint/no-unused-vars */
import Button from '../../Components/Button/Button';
import { ErrorMessage, Field, Form, Formik, useFormikContext } from 'formik';
import * as Yup from 'yup';
import { PATHS } from '../../utils/consts';
import './AddCandidates.css';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { CandidatesCollection } from '../../Models/CandidatesCollection';

const validationSchema = Yup.object().shape({
    // Adjust your validation schema accordingly
    Candidates: Yup.array().of(
        Yup.string()
            .min(3, 'Kandydat powinien zawierać przynajmniej trzy litery')
            .required('Pole wymagane')
    ),
});

const AddCandidates = () => {
    const params = useParams<{ votingId: string }>();

    const [votingId, setVotingId] = useState<string>();
    const [candidates, setCandidates] = useState<string[]>(['']);

    useEffect(() => {
        setVotingId(params.votingId);
    }, []);

    const handleAddCandidate = () => {
        setCandidates([...candidates, '']);
    };

    const handleRemoveCandidate = (index: number) => {
        const updatedCandidates = [...candidates];
        updatedCandidates.splice(index, 1);
        setCandidates(updatedCandidates);
        //setFieldValue('Candidates[0]', '');
    };

    const showCandidates = (values: CandidatesCollection) => {
        console.log(values);
    };
    return (
        <div>
            <Formik
                initialValues={{ Candidates: [''] }}
                validationSchema={validationSchema}
                onSubmit={(formCandidates: CandidatesCollection, form) => {
                    showCandidates(formCandidates);
                    //works but I have to fix it
                }}
            >
                <div className="form-container">
                    <Form>
                        <h1 className="createVoting-header">
                            Dodaj kandydatów
                        </h1>
                        <div className="input-div">
                            {candidates.map((candidate, index) => (
                                <div key={index} className="VotingType">
                                    <label htmlFor={`Candidates[${index}]`}>
                                        Kandydat {index + 1}:
                                    </label>
                                    <Field
                                        type="text"
                                        name={`Candidates[${index}]`}
                                        className="input-text"
                                    />
                                    <ErrorMessage
                                        name={`Candidates[${index}]`}
                                        component="div"
                                        className="error-message"
                                    />
                                    {index > 0 && (
                                        <a
                                            href="#"
                                            onClick={() => {
                                                handleRemoveCandidate(index); //maybe create separate component to delete?
                                            }}
                                        >
                                            Remove
                                        </a>
                                    )}
                                </div>
                            ))}
                            <a onClick={handleAddCandidate}>Add Candidate</a>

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
        </div>
    );
};

export default AddCandidates;
