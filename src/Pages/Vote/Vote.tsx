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

const validationSchema = Yup.object().shape({
    CandidateNr: Yup.number().required().moreThan(0),
    VoteId: Yup.string().required(),
    UserId: Yup.number().required(),
});
const Vote = () => {
    const [errorMessage] = useState('');
    // eslint-disable-next-line no-unused-vars
    const { sendVote } = useData();
    const { user, vote } = useStore();
    const Navigate = useNavigate();
    const params = useParams<{ voteId: string }>();
    if (!params.voteId) {
        Navigate(PATHS.UserHome);
        return null;
    }
    const candidateList = [
        { nr: 1, name: 'TUSK Donald' },
        { nr: 2, name: 'DUDA Andrzej' },
        { nr: 3, name: 'HOŁOWNIA Szymon' },
        { nr: 4, name: 'KURZYNA Rafał' },
        { nr: 5, name: 'KUCZYŃSKI Przemysław' },
    ];
    const voteId =
        typeof params.voteId === 'string'
            ? parseInt(params.voteId, 10)
            : params.voteId;

    const darkTheme = createTheme({ palette: { mode: 'dark' } });

    const handleSubmit = (values: ISendVote) => {
        sendVote(values);
        Navigate(PATHS.UserHome);
    };
    return (
        <ThemeProvider theme={darkTheme}>
            <Formik
                initialValues={{
                    VoteId: voteId,
                    UserId: user?.id as number,
                    CandidateNr: 0,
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
                                {candidateList.map((candidate) => (
                                    <div
                                        key={candidate.nr}
                                        className={
                                            values.CandidateNr === candidate.nr
                                                ? 'candidate-container green-border'
                                                : 'candidate-container'
                                        }
                                        onClick={() =>
                                            setFieldValue(
                                                'CandidateNr',
                                                candidate.nr
                                            )
                                        }
                                    >
                                        <Radio
                                            value={1}
                                            name="CandidateNr"
                                            checked={
                                                values.CandidateNr ===
                                                candidate.nr
                                            }
                                            color="success"
                                            id={String(candidate.nr)}
                                            onChange={() =>
                                                setFieldValue(
                                                    'CandidateNr',
                                                    candidate.nr
                                                )
                                            }
                                        />
                                        <label
                                            className="candidate-label"
                                            htmlFor={String(candidate.nr)}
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
        </ThemeProvider>
    );
};

export default Vote;
