import React, { useState } from 'react';
import './AddSessionDatesDialog.css';
import { Button, Dialog, DialogContent, DialogTitle } from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import {
    DateValidationError,
    PickerChangeHandlerContext,
} from '@mui/x-date-pickers';

const AddSessionDateDialog: React.FC<AddDateDialogProps> = ({
    open,
    onClose,
    onAddDate,
}) => {
    const [dateString, setDateString] = useState('');

    const handleClose = () => {
        setDateString('');
        onClose();
    };

    const handleAddDate = () => {
        onAddDate(dateString);
        setDateString('');
        onClose();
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
            <DialogTitle>Dodaj datę</DialogTitle>
            <DialogContent className="custom-dialog_content">
                <DatePicker
                    className="datePicker-Dates"
                    name="pickDate"
                    label="Data:"
                    format="dd/MM/yyyy"
                    onChange={(
                        val: Date | null,
                        // eslint-disable-next-line no-unused-vars
                        context: PickerChangeHandlerContext<DateValidationError>
                    ) => {
                        if (val) {
                            const formattedDate =
                                val.toLocaleDateString('en-GB');
                            setDateString(formattedDate);
                        }
                    }}
                />
                <div></div>
                <Button
                    variant="contained"
                    color="primary"
                    className="AddDateDialog-button-save"
                    onClick={handleAddDate}
                >
                    Zapisz
                </Button>
            </DialogContent>
        </Dialog>
    );
};

interface AddDateDialogProps {
    open: boolean;
    onClose: () => void;
    // eslint-disable-next-line no-unused-vars
    onAddDate: (dateString: string) => void;
}

export default AddSessionDateDialog;
