import Button from '../../Components/Button/Button';
import { Field, Form, Formik } from 'formik';
import './AddSessionDates.css';
import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useSnackbar } from '../../Hooks/useSnackbar';
import usePutData from '../../Hooks/usePutData';
import AddSessionDatesDialog from '../../Components/AddSessionDatesDialog/AddSessionDatesDialog';
import DeleteSessionDate from '../../Components/DeleteSessionDate/DeleteSessionDate';

const AddSessionDates = () => {
    const navigate = useNavigate();
    const { addDatesToSession } = usePutData();
    const [dates, setDates] = useState<string[]>([]);
    const [openDialog, setOpenDialog] = useState(false);
    const showSnackbar = useSnackbar();
    const params = useParams<{ sessionId: string }>();

    const handleOpenDialog = () => {
        setOpenDialog(true);
    };

    const handleCloseDialog = () => {
        setOpenDialog(false);
    };

    const handleAddDate = (dateString: string) => {
        setDates([...dates, dateString]);
    };

    const handleRemoveDate = (index: number) => {
        const updatedDates = [...dates];
        updatedDates.splice(index, 1);
        setDates(updatedDates);
    };

    const handleSubmit = async () => {
        if (params.sessionId != null && params.sessionId != undefined) {
            const response = await addDatesToSession(
                dates,
                parseInt(params.sessionId)
            );
            if (response.succeed) {
                showSnackbar(response.message, 'success');
                navigate(-1);
            } else showSnackbar(response.message || 'Wystąpił błąd', 'error');
        }
    };

    return (
        <div>
            <Formik
                initialValues={{ Dates: [''] }}
                onSubmit={() => {
                    handleSubmit();
                }}
            >
                <div className="form-container">
                    <Form>
                        <h1 className="createDate-header">
                            Dodawanie dat posiedzenia sejmu
                        </h1>
                        <div className="input-div">
                            {dates.map((date, index) => (
                                <div key={index} className="VotingType">
                                    <label htmlFor={`Dates[${index}]`}>
                                        Data {index + 1}:
                                    </label>
                                    <Field
                                        type="text"
                                        value={date}
                                        name={`Dates[${index}]`}
                                        className="input-text"
                                        disabled
                                    />
                                    {index >= 0 && (
                                        <DeleteSessionDate
                                            indexOfCandy={index}
                                            onRemoveClick={handleRemoveDate}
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
                                <AddSessionDatesDialog
                                    open={openDialog}
                                    onClose={handleCloseDialog}
                                    onAddDate={handleAddDate}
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
                                    text="Dodaj"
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

export default AddSessionDates;
