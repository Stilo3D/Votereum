import { Field, Form, Formik } from 'formik';
import './AddOptionsToListVoting.css';
import { useState } from 'react';
import DeleteCandidate from '../DeleteCandidate/DeleteCandidate';
import AddCandidateDialog from '../AddCandidateDialog/AddCanddiateDialog';

const AddOptionsToListVoting: React.FC<AddOptionsToListVotingProps> = ({
    // eslint-disable-next-line react/prop-types
    onAddOption,
    // eslint-disable-next-line react/prop-types
    onRemoveOption,
}) => {
    const [options, setOptions] = useState<string[]>([]);
    const [openDialog, setOpenDialog] = useState(false);

    const handleOpenDialog = () => {
        setOpenDialog(true);
    };

    const handleCloseDialog = () => {
        setOpenDialog(false);
    };

    const handleAddOption = (optionName: string) => {
        setOptions([...options, optionName]);
        onAddOption(optionName);
    };

    const handleRemoveOption = (index: number) => {
        const updatedOptions = [...options];
        updatedOptions.splice(index, 1);
        setOptions(updatedOptions);
        onRemoveOption(index);
    };

    return (
        <div>
            <Formik
                initialValues={{ Options: [''] }}
                onSubmit={() => {
                    ('');
                }}
            >
                <Form>
                    <div className="header-of-option">Dodaj opcje</div>
                    <div className="input-div">
                        {options.map((option, index) => (
                            <div key={index} className="VotingType">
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
                                {index >= 0 && (
                                    <DeleteCandidate
                                        indexOfCandy={index}
                                        onRemoveClick={handleRemoveOption}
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
                                onAddCandidate={handleAddOption}
                                exceptionalUsage={true}
                            />
                        </div>
                    </div>
                </Form>
            </Formik>
        </div>
    );
};

interface AddOptionsToListVotingProps {
    // eslint-disable-next-line no-unused-vars
    onAddOption: (optionName: string) => void;
    // eslint-disable-next-line no-unused-vars
    onRemoveOption: (optionNr: number) => void;
}

export default AddOptionsToListVoting;
