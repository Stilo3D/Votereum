import React, { ChangeEvent, useEffect, useState } from 'react';
import './AddSchedulePointDialog.css';
import {
    Button,
    Dialog,
    DialogContent,
    DialogTitle,
    FormHelperText,
    InputLabel,
    TextField,
} from '@mui/material';

const AddSchedulePointDialog: React.FC<AddSchedulePointDialogProps> = ({
    open,
    onClose,
    onAddPoint,
    onEditPoint,
    startOrder,
    editingMode,
    idUpdate,
    editContent,
    editOrder,
}) => {
    const [content, setContent] = useState('');
    const [order, setOrder] = useState(0);
    const [id, setId] = useState(0);
    const [mainColor, setMainColor] = useState('white');
    const [helper, setHelper] = useState(false);

    const handleClose = () => {
        setContent('');
        setOrder(startOrder);
        setHelper(false);
        setMainColor('white');
        onClose();
    };

    const handleAddPoint = () => {
        if (content.length < 10) {
            setHelper(true);
            setMainColor('red');
        } else {
            onAddPoint(content, order);
            setHelper(false);
            setMainColor('white');
            setContent('');
            onClose();
        }
    };

    const handleEditPoint = () => {
        if (content.length < 10) {
            setHelper(true);
            setMainColor('red');
        } else {
            onEditPoint(content, order, id);
            setHelper(false);
            setMainColor('white');
            setContent('');
            onClose();
        }
    };
    const handleOrderChange = (e: ChangeEvent<HTMLInputElement>) => {
        setOrder(parseInt(e.target.value, 10));
    };

    useEffect(() => {
        setOrder(startOrder);
    }, [startOrder]);

    useEffect(() => {
        setContent(editContent);
        setOrder(editOrder);
        setId(idUpdate);
    }, [editContent, editOrder, idUpdate]);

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
            <DialogTitle className="add-point-title">
                Dodaj Punkt Harmonogramu
            </DialogTitle>
            <DialogContent className="custom-dialog_content">
                <InputLabel>Treść punktu harmonogramu</InputLabel>
                <TextField
                    value={content}
                    multiline
                    rows={5}
                    onChange={(e: {
                        target: { value: React.SetStateAction<string> };
                    }) => setContent(e.target.value)}
                    onBlur={() => {
                        if (content.length < 10) {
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
                            //padding: '5px 5px !important',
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
                                Podaj co najmniej 10 znaków
                            </FormHelperText>
                        )
                    }
                />
                <InputLabel>Podaj nr porządkowy</InputLabel>
                <TextField
                    className="add-point-field"
                    value={order}
                    onChange={handleOrderChange}
                    type="number"
                    onBlur={() => {
                        if (content.length < 10) {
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
                            width: '5vw',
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
                                Podaj liczbę całkowitą
                            </FormHelperText>
                        )
                    }
                />
                <Button
                    variant="contained"
                    color="primary"
                    className="AddPointDialog-button-save"
                    onClick={editingMode ? handleEditPoint : handleAddPoint}
                >
                    Zapisz
                </Button>
            </DialogContent>
        </Dialog>
    );
};

interface AddSchedulePointDialogProps {
    open: boolean;
    onClose: () => void;
    // eslint-disable-next-line no-unused-vars
    onAddPoint: (content: string, order: number) => void;
    // eslint-disable-next-line no-unused-vars
    onEditPoint: (content: string, order: number, id: number) => void;
    startOrder: number;
    editingMode: boolean;
    idUpdate: number;
    editContent: string;
    editOrder: number;
}

export default AddSchedulePointDialog;
