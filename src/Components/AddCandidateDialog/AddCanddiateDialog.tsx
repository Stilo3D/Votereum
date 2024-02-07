import React, { useEffect, useState } from 'react';
import './AddCandidateDialog.css';
import {
    Button,
    Dialog,
    DialogContent,
    DialogTitle,
    FormHelperText,
    TextField,
} from '@mui/material';

const AddCandidateDialog: React.FC<AddCandidateDialogProps> = ({
    open,
    onClose,
    onAddCandidate,
    exceptionalUsage = false,
}) => {
    const [candidateName, setCandidateName] = useState('');
    const [mainColor, setMainColor] = useState('white');
    const [helper, setHelper] = useState(false);
    const [fieldLabel, setFieldLabel] = useState('Podaj imię i nazwisko');
    const [dialogTitle, setDialogTitle] = useState('Dodaj kandydata');
    const [errorMessage, setErrorMessage] = useState(
        'Podaj pełne imię i nazwisko kandydata'
    );

    const handleClose = () => {
        setCandidateName('');
        setHelper(false);
        setMainColor('white');
        onClose();
    };

    const handleAddCandidate = () => {
        if (candidateName.length < 3) {
            setHelper(true);
            setMainColor('red');
        } else {
            onAddCandidate(candidateName);
            setHelper(false);
            setMainColor('white');
            setCandidateName('');
            onClose();
        }
    };

    useEffect(() => {
        if (exceptionalUsage) {
            setDialogTitle('Dodaj opcję');
            setErrorMessage('Wprowadź prawidłową opcję');
            setFieldLabel('Wprowadź opcję');
        }
    }, [exceptionalUsage]);

    return (
        <Dialog
            open={open}
            onClose={handleClose}
            PaperProps={{
                style: {
                    borderRadius: '10px',
                    backgroundColor: 'black',
                    boxShadow: '0px 0px 13px 1px rgba(255, 255, 255, .2)',
                    color: 'white',
                    padding: '0.6em',
                },
            }}
        >
            <DialogTitle>{dialogTitle}</DialogTitle>
            <DialogContent className="custom-dialog_content">
                <TextField
                    label={fieldLabel}
                    value={candidateName}
                    onChange={(e: {
                        target: { value: React.SetStateAction<string> };
                    }) => setCandidateName(e.target.value)}
                    onBlur={() => {
                        if (candidateName.length < 3) {
                            setHelper(true);
                            setMainColor('red');
                        } else {
                            setHelper(false);
                            setMainColor('white');
                        }
                    }}
                    fullWidth
                    InputProps={{
                        style: {
                            color: 'white',
                            borderRadius: '6px',
                            padding: '0px 5px',
                        },
                    }}
                    InputLabelProps={{
                        style: {
                            color: `${mainColor}`,
                        },
                    }}
                    id="outlined-error-helper-text"
                    helperText={
                        helper && (
                            <FormHelperText style={{ color: 'red' }}>
                                {errorMessage}
                            </FormHelperText>
                        )
                    }
                />
                <Button
                    variant="contained"
                    color="primary"
                    className="AddCandidateDialog-button-save"
                    onClick={handleAddCandidate}
                >
                    Zapisz
                </Button>
            </DialogContent>
        </Dialog>
    );
};

interface AddCandidateDialogProps {
    open: boolean;
    onClose: () => void;
    // eslint-disable-next-line no-unused-vars
    onAddCandidate: (candidateName: string) => void;
    exceptionalUsage?: boolean;
}

export default AddCandidateDialog;
