import React, { useState } from 'react';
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
}) => {
    const [candidateName, setCandidateName] = useState('');
    const [mainColor, setMainColor] = useState('white');
    const [helper, setHelper] = useState(false);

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
            <DialogTitle>Dodaj kandydata</DialogTitle>
            <DialogContent>
                <TextField
                    label="Podaj imię i nazwisko"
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
                            border: `1px solid ${mainColor}`,
                            borderRadius: '6px',
                            padding: '0px 5px',
                        },
                    }}
                    InputLabelProps={{
                        style: {
                            marginLeft: '3%',
                            color: `${mainColor}`,
                        },
                    }}
                    id="outlined-error-helper-text"
                    helperText={
                        helper && (
                            <FormHelperText style={{ color: 'red' }}>
                                Podaj pełne imię i nazwisko kandydata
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
}

export default AddCandidateDialog;
