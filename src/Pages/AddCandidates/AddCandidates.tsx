import Button from '../../Components/Button/Button';
import { Field, Form, Formik } from 'formik';
import './AddCandidates.css';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DeleteCandidate from '../../Components/DeleteCandidate/DeleteCandidate';
import AddCandidateDialog from '../../Components/AddCandidateDialog/AddCanddiateDialog';
import { useSnackbar } from '../../Hooks/useSnackbar';
import useVotings from '../../Hooks/useVotings';
import { PATHS } from '../../utils/consts';
import useStore from '../../Zustand/useStore';
import Loader from '../../Hooks/Loader';

const AddCandidates = () => {
    const navigate = useNavigate();
    const { addCandidates } = useVotings();
    const [candidates, setCandidates] = useState<string[]>([]);
    const [openDialog, setOpenDialog] = useState(false);
    const { isLoading, setIsLoading } = useStore();
    const showSnackbar = useSnackbar();

    const handleOpenDialog = () => {
        setOpenDialog(true);
    };

    const handleCloseDialog = () => {
        setOpenDialog(false);
    };

    const handleAddCandidate = (candidateName: string) => {
        setCandidates([...candidates, candidateName]);
    };

    const handleRemoveCandidate = (index: number) => {
        const updatedCandidates = [...candidates];
        updatedCandidates.splice(index, 1);
        setCandidates(updatedCandidates);
    };

    const handleSubmit = async () => {
        if (candidates.length > 1) {
            setIsLoading(true);
            const response = await addCandidates(candidates);
            if (response.succeed) {
                showSnackbar('Kandydaci dodani pomyślnie', 'success');
                navigate(PATHS.DisplayManagerVotingsList);
            } else
                showSnackbar(response.errorMessage || 'Wystąpił błąd', 'error');
        } else showSnackbar('Dodaj przynajmniej dwóch kandydatów', 'error');

        setIsLoading(false);
    };

    return (
        <div>
            {isLoading ? (
                <Loader
                    message={
                        'Proszę czekać, trwa dodawanie kandydatów do głosowania'
                    }
                />
            ) : (
                <Formik
                    initialValues={{ Candidates: [''] }}
                    onSubmit={() => {
                        handleSubmit();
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
                                            value={candidate}
                                            name={`Candidates[${index}]`}
                                            className="input-text"
                                            disabled
                                        />
                                        {index >= 0 && (
                                            <DeleteCandidate
                                                indexOfCandy={index}
                                                onRemoveClick={
                                                    handleRemoveCandidate
                                                }
                                            />
                                        )}
                                    </div>
                                ))}
                                <div className="createVoting-div-addCandidate">
                                    <a
                                        className="createVoting-link-addCandidate"
                                        onClick={handleOpenDialog}
                                    >
                                        Dodaj
                                    </a>
                                    <AddCandidateDialog
                                        open={openDialog}
                                        onClose={handleCloseDialog}
                                        onAddCandidate={handleAddCandidate}
                                    />
                                </div>
                                <div className="createVoting-buttons-div">
                                    <Button
                                        type="button"
                                        text="Wstecz"
                                        className="btn1 registerButton"
                                        onClick={() => navigate(-1)}
                                        fontWeight={100}
                                    />
                                    <Button
                                        type="submit"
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
