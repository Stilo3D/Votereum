import { useNavigate } from 'react-router';
import './VotingPanel.css';
import useData from '../../Hooks/useData';
import * as Yup from 'yup';
import Button from '../../Components/Button/Button';
import { ErrorMessage, Form, Formik } from 'formik';
import { Radio } from '@mui/material';
import useStore from '../../Zustand/useStore';
import { PATHS } from '../../utils/consts';
import { useState } from 'react';
import { useSnackbar } from '../../Hooks/useSnackbar';
import Loader from '../../Hooks/Loader';
import { IActiveSessionVotingData } from '../../Models/responses/IActiveSessionVotingData';
import { ISendVoteForSessionVoting } from '../../Models/requests/ISendVoteForSessionVoting';

const validationSchema = Yup.object().shape({
    OptionNr: Yup.number().required().moreThan(-1),
    VotingId: Yup.string().required(),
    UserId: Yup.number().required(),
});
const Vote = (voting: IActiveSessionVotingData, isManager: boolean) => {
    const [errorMessage] = useState('');
    const { sendVoteForSessionVoting } = useData();
    const { user, isLoading, setIsLoading } = useStore();
    const Navigate = useNavigate();

    const showSnackbar = useSnackbar();

    const handleSubmit = async (values: ISendVoteForSessionVoting) => {
        setIsLoading(true);
        const res = await sendVoteForSessionVoting(values);
        if (res.succeed) {
            showSnackbar('Zagłosowano pomyślnie', 'success');
        } else {
            showSnackbar('Wystąpił nieoczekiwany błąd', 'error');
        }
        setIsLoading(false);
        Navigate(PATHS.UserHome);
    };
    return (
        <div>
            {isLoading ? (
                <Loader message="Proszę czekać, trwa przetwarzanie głosu" />
            ) : (
                <Formik
                    initialValues={{
                        VotingId: voting.id,
                        UserId: user?.id as number,
                        OptionNr: -1,
                    }}
                    validationSchema={validationSchema}
                    onSubmit={(values: ISendVoteForSessionVoting) =>
                        handleSubmit(values)
                    }
                >
                    {({ values, isValid, dirty, setFieldValue }) => (
                        <div className="vote-container">
                            <Form>
                                <h1 className="vote-header">{voting?.name}</h1>
                                <a className="vote-description">
                                    {voting?.description}
                                </a>
                                <div className="candidates-container">
                                    <div
                                        key={1}
                                        className={
                                            values.OptionNr === 1
                                                ? 'candidate-container green-border'
                                                : 'candidate-container'
                                        }
                                        onClick={() =>
                                            setFieldValue('OptionNr', 1)
                                        }
                                    >
                                        <Radio
                                            value={1}
                                            name="OptionNr"
                                            checked={values.OptionNr === 1}
                                            color="success"
                                            id={String(1)}
                                            onChange={() =>
                                                setFieldValue('OptionNr', 1)
                                            }
                                        />
                                        <label
                                            className="candidate-label"
                                            htmlFor={String(1)}
                                        >
                                            ZA
                                        </label>
                                        <ErrorMessage
                                            name="Erorr"
                                            component="div"
                                            className="error-message"
                                        />
                                    </div>
                                    <div
                                        key={2}
                                        className={
                                            values.OptionNr === 2
                                                ? 'candidate-container green-border'
                                                : 'candidate-container'
                                        }
                                        onClick={() =>
                                            setFieldValue('OptionNr', 2)
                                        }
                                    >
                                        <Radio
                                            value={2}
                                            name="OptionNr"
                                            checked={values.OptionNr === 2}
                                            color="success"
                                            id={String(2)}
                                            onChange={() =>
                                                setFieldValue('OptionNr', 2)
                                            }
                                        />
                                        <label
                                            className="candidate-label"
                                            htmlFor={String(2)}
                                        >
                                            PRZECIW
                                        </label>
                                        <ErrorMessage
                                            name="Erorr"
                                            component="div"
                                            className="error-message"
                                        />
                                    </div>
                                    <div
                                        key={3}
                                        className={
                                            values.OptionNr === 3
                                                ? 'candidate-container green-border'
                                                : 'candidate-container'
                                        }
                                        onClick={() =>
                                            setFieldValue('OptionNr', 3)
                                        }
                                    >
                                        <Radio
                                            value={3}
                                            name="OptionNr"
                                            checked={values.OptionNr === 3}
                                            color="success"
                                            id={String(1)}
                                            onChange={() =>
                                                setFieldValue('OptionNr', 3)
                                            }
                                        />
                                        <label
                                            className="candidate-label"
                                            htmlFor={String(3)}
                                        >
                                            WSZTRZYMUJĘ SIĘ
                                        </label>
                                        <ErrorMessage
                                            name="Erorr"
                                            component="div"
                                            className="error-message"
                                        />
                                    </div>
                                    {errorMessage && (
                                        <div className="error-message">
                                            {errorMessage}
                                        </div>
                                    )}
                                </div>
                                <div className="vote-buttons-div">
                                    <Button
                                        text="Wstecz"
                                        className="btn1 registerButton"
                                        onClick={() => Navigate(-1)}
                                        color="Purple"
                                        fontWeight={100}
                                    />
                                    <Button
                                        type="submit"
                                        text="Oddaj Głos"
                                        className="btn1 submitButton"
                                        disabled={!isValid || !dirty}
                                        fontWeight={100}
                                    />
                                    {isManager && (
                                        <Button
                                            text="Zakończ głosowanie"
                                            className="btn1"
                                            fontWeight={100}
                                        />
                                    )}
                                </div>
                            </Form>
                        </div>
                    )}
                </Formik>
            )}
        </div>
    );
};

export default Vote;
