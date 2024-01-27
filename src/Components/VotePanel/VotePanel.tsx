import './VotePanel.css';
import useData from '../../Hooks/useData';
import * as Yup from 'yup';
import Button from '../Button/Button';
import { ErrorMessage, Form, Formik } from 'formik';
import { Radio } from '@mui/material';
import useStore from '../../Zustand/useStore';
import { useState } from 'react';
import { useSnackbar } from '../../Hooks/useSnackbar';
import Loader from '../../Hooks/Loader';
import { IActiveSessionVotingData } from '../../Models/responses/IActiveSessionVotingData';
import { ISendVoteForSessionVoting } from '../../Models/requests/ISendVoteForSessionVoting';

const validationSchema = Yup.object().shape({
    OptionNr: Yup.number().required().moreThan(-2),
    VotingId: Yup.string().required(),
    UserId: Yup.number().required(),
});

const VotePanel = (voting: IActiveSessionVotingData) => {
    const [errorMessage] = useState('');
    const { sendVoteForSessionVoting } = useData();
    const { user, isLoading, setIsLoading } = useStore();
    const showSnackbar = useSnackbar();

    const handleSubmit = async (values: ISendVoteForSessionVoting) => {
        console.log(values);
        setIsLoading(true);
        const res = await sendVoteForSessionVoting(values);
        if (res.succeed) showSnackbar('Zagłosowano pomyślnie', 'success');
        else showSnackbar('Wystąpił nieoczekiwany błąd', 'error');

        setIsLoading(false);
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
                        OptionNr: 100,
                    }}
                    validationSchema={validationSchema}
                    onSubmit={(values: ISendVoteForSessionVoting) =>
                        handleSubmit(values)
                    }
                >
                    {({ values, dirty, setFieldValue }) =>
                        !voting?.voted ? (
                            <div className="vote-container">
                                <Form>
                                    <h1 className="vote-header">
                                        {voting?.name}
                                    </h1>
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
                                                name="OptionNr"
                                                checked={values.OptionNr === 1}
                                                color="success"
                                                id={String(1)}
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
                                                values.OptionNr === -1
                                                    ? 'candidate-container green-border'
                                                    : 'candidate-container'
                                            }
                                            onClick={() =>
                                                setFieldValue('OptionNr', -1)
                                            }
                                        >
                                            <Radio
                                                name="OptionNr"
                                                checked={values.OptionNr === -1}
                                                color="success"
                                                id={String(2)}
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
                                                values.OptionNr === 0
                                                    ? 'candidate-container green-border'
                                                    : 'candidate-container'
                                            }
                                            onClick={() =>
                                                setFieldValue('OptionNr', 0)
                                            }
                                        >
                                            <Radio
                                                name="OptionNr"
                                                checked={values.OptionNr === 0}
                                                color="success"
                                                id={String(1)}
                                            />
                                            <label
                                                className="candidate-label"
                                                htmlFor={String(3)}
                                            >
                                                WSTRZYMUJĘ SIĘ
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
                                            type="submit"
                                            text="Oddaj Głos"
                                            className="btn1 submitButton"
                                            disabled={!dirty}
                                            fontWeight={100}
                                        />
                                    </div>
                                </Form>
                            </div>
                        ) : (
                            <h3 className="after-vote">
                                Oddałeś już swój głos
                            </h3>
                        )
                    }
                </Formik>
            )}
        </div>
    );
};

export default VotePanel;
