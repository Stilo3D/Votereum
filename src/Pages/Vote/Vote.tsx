import { useNavigate, useParams } from 'react-router';
import './Vote.css';
import useData from '../../Hooks/useData';
import * as Yup from 'yup';
import Button from '../../Components/Button/Button';
import { ErrorMessage, Form, Formik } from 'formik';
import { ISendVote } from '../../Models/requests/ISendVote';
import { Radio } from '@mui/material';
import useStore from '../../Zustand/useStore';
import { PATHS } from '../../utils/consts';
import { useState } from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { useSnackbar } from '../../Hooks/useSnackbar';
import Loader from '../../Hooks/Loader';

const validationSchema = Yup.object().shape({
    CandidateNr: Yup.number().required().moreThan(-1),
    VoteId: Yup.string().required(),
    UserId: Yup.number().required(),
});
const Vote = () => {
    const [errorMessage] = useState('');
    // eslint-disable-next-line no-unused-vars
    const { sendVote } = useData();
    const { user, vote, isLoading, setIsLoading } = useStore();
    const Navigate = useNavigate();
    const params = useParams<{ voteId: string }>();

    const showSnackbar = useSnackbar();
    if (!params.voteId) {
        Navigate(PATHS.UserHome);
        return null;
    }

    const voteId =
        typeof params.voteId === 'string'
            ? parseInt(params.voteId, 10)
            : params.voteId;

    const darkTheme = createTheme({ palette: { mode: 'dark' } });

    const handleSubmit = async (values: ISendVote) => {
        setIsLoading(true);
        const res = await sendVote(values);
        if (res.succeed) {
            showSnackbar('Zagłosowano pomyślnie', 'success');
        } else {
            showSnackbar('Wystąpił nieoczekiwany błąd', 'error');
        }
        setIsLoading(false);
        Navigate(PATHS.UserHome);
    };
    return (
        <ThemeProvider theme={darkTheme}>
            {isLoading ? (
                <Loader message="Proszę czekać, trwa przetwarzanie głosu" />
            ) : (
                <Formik
                    initialValues={{
                        VoteId: voteId,
                        UserId: user?.id as number,
                        CandidateNr: -1,
                    }}
                    validationSchema={validationSchema}
                    onSubmit={(values: ISendVote) => handleSubmit(values)}
                >
                    {({ values, isValid, dirty, setFieldValue }) => (
                        <div className="vote-container">
                            <Form>
                                <h1 className="vote-header">{vote?.name}</h1>
                                <a className="vote-description">
                                    {vote?.description}
                                </a>
                                <div className="candidates-container">
                                    {vote?.results.map((candidate) => (
                                        <div
                                            key={candidate.candidateNr}
                                            className={
                                                values.CandidateNr ===
                                                candidate.candidateNr
                                                    ? 'candidate-container green-border'
                                                    : 'candidate-container'
                                            }
                                            onClick={() =>
                                                setFieldValue(
                                                    'CandidateNr',
                                                    candidate.candidateNr
                                                )
                                            }
                                        >
                                            <Radio
                                                value={1}
                                                name="CandidateNr"
                                                checked={
                                                    values.CandidateNr ===
                                                    candidate.candidateNr
                                                }
                                                color="success"
                                                id={String(
                                                    candidate.candidateNr
                                                )}
                                                onChange={() =>
                                                    setFieldValue(
                                                        'CandidateNr',
                                                        candidate.candidateNr
                                                    )
                                                }
                                            />
                                            <label
                                                className="candidate-label"
                                                htmlFor={String(
                                                    candidate.candidateNr
                                                )}
                                            >
                                                {candidate.name}
                                            </label>
                                            <ErrorMessage
                                                name="Erorr"
                                                component="div"
                                                className="error-message"
                                            />
                                        </div>
                                    ))}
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
                                        link={PATHS.UserHome}
                                        color="Purple"
                                        fontWeight={100}
                                    />
                                    <Button
                                        text="Oddaj Głos"
                                        className="btn1 submitButton"
                                        disabled={!isValid || !dirty}
                                        fontWeight={100}
                                    />
                                </div>
                            </Form>
                        </div>
                    )}
                </Formik>
            )}
        </ThemeProvider>
    );
};

export default Vote;
