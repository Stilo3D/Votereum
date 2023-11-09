/* eslint-disable react/prop-types */
import Button from '../../Components/Button/Button';
import { useEffect, useState } from 'react';
import { ErrorMessage, Field, Form, Formik } from 'formik';
import * as Yup from 'yup';
import { PATHS } from '../../utils/consts';
import './CreateVotingProcedure.css';
import { CreateVotingProcedureState } from '../../Models/CreateVotingProcedureState';
import putData from '../../Hooks/putData';
import useData from '../../Hooks/useData';
import { IUsersPartData } from '../../Models/responses/IUsersPartData';
import { useNavigate, useParams } from 'react-router-dom';
import Loader from '../../Hooks/Loader';
import { useSnackbar } from '../../Hooks/useSnackbar';
import useStore from '../../Zustand/useStore';
import useVotings from '../../Hooks/useVotings';
import { IVotingData } from '../../Models/responses/IVotingData';

const validationSchema = Yup.object().shape({
    VotingProcedureType: Yup.string()
        .required('Pole wymagane')
        .oneOf(['2', '3', '1'], 'Typ wyborów musi zostać wybrany'),
    VotingProcedureTitle: Yup.string()
        .min(3, 'Tytuł powinien zawierać przynajmniej trzy litery')
        .required('Pole wymagane'),
    VotingProcedureDescription: Yup.string()
        .min(10, 'Opis powinien być dłuższy')
        .required('Pole wymagane'),
});
interface CreateVotingProps {
    typeId: number;
}
const CreateVotingProcedure: React.FC<CreateVotingProps> = ({ typeId }) => {
    const Navigate = useNavigate();
    const showSnackbar = useSnackbar();
    const { createVotingProcedure, updateVotingProcedure } = putData();
    const { getManagementPeople } = useData();
    const { getVoting } = useVotings();
    const { isLoading, setIsLoading, setVote } = useStore();
    const [managePeople, setManagePeople] = useState<IUsersPartData[]>([]);
    const [errorMessage, setErrorMessage] = useState('');
    const [idUpdate, setIdUpdate] = useState(0);
    const params = useParams<{ votingProcedureId: string }>();
    const [initialValues, setInitialValues] = useState({
        VotingProcedureTitle: '',
        VotingProcedureType: typeId,
        VotingProcedureDescription: '',
        VotingProcedureMgmtPerson: 0,
    });
    useEffect(() => {
        const getOneVotingProcedure = async () => {
            if (
                params.votingProcedureId != null &&
                params.votingProcedureId != undefined
            ) {
                const response = await getVoting(
                    typeId,
                    parseInt(params.votingProcedureId)
                );
                if (response.succeed) {
                    const data = JSON.stringify(response.data);
                    const votesData = JSON.parse(data);
                    const vote: IVotingData = votesData;
                    if (vote && vote.managerId) {
                        setInitialValues({
                            VotingProcedureTitle: vote?.name,
                            VotingProcedureType: vote?.typeID,
                            VotingProcedureDescription: vote?.description,
                            VotingProcedureMgmtPerson: vote?.managerId,
                        });
                    }
                    setVote(vote);
                }
            }
        };
        if (
            params.votingProcedureId != null &&
            params.votingProcedureId != undefined
        ) {
            setIdUpdate(parseInt(params.votingProcedureId));
            getOneVotingProcedure();
        } else {
            setIdUpdate(0);
        }
    }, []);

    const handleSubmit = async (values: CreateVotingProcedureState) => {
        setIsLoading(true);
        let response;
        if (idUpdate == 0) {
            response = await createVotingProcedure(values);
        } else {
            values.IdUpdate = idUpdate;
            response = await updateVotingProcedure(values);
        }
        if (response.succeed) {
            Navigate(PATHS.Votes);
            showSnackbar(response.message || '', 'success');
        } else {
            showSnackbar(
                response.errorMessage || 'Wystąpił nieoczekiwany błąd',
                'error'
            );
        }
        if (response.errorMessage) {
            setErrorMessage(response.errorMessage);
        }
        setIsLoading(false);
    };
    useEffect(() => {
        const getManagePeople = async () => {
            const response = await getManagementPeople();
            if (response.succeed) {
                const data = JSON.stringify(response.data);
                const managePeopleData = JSON.parse(data);
                const users: IUsersPartData[] = managePeopleData.users;
                setManagePeople(users);
            }
        };
        getManagePeople();
    }, []);

    return (
        <div>
            {isLoading ? (
                <Loader
                    message={
                        'Proszę czekać, trwa ' +
                        (idUpdate == 0 ? 'dodawanie ' : 'aktulizacja ') +
                        'procedury głosowania'
                    }
                />
            ) : (
                <Formik
                    initialValues={initialValues}
                    validationSchema={validationSchema}
                    onSubmit={(values: CreateVotingProcedureState) =>
                        handleSubmit(values)
                    }
                    enableReinitialize
                >
                    {() => {
                        return (
                            <div className="form-container">
                                <Form>
                                    <h1 className="createVotingProcedure-header">
                                        {idUpdate == 0
                                            ? 'Stwórz procedurę głosowania'
                                            : 'Edytuj procedurę głosowania'}
                                    </h1>
                                    <div className="input-div">
                                        <div className="VotingProcedureType">
                                            <label htmlFor="VotingProcedureType">
                                                Typ:
                                            </label>
                                            <Field
                                                type="text"
                                                name="VotingProcedureType"
                                                className="input-text"
                                                as="select"
                                                disabled={idUpdate != 0}
                                            >
                                                <option
                                                    value="0"
                                                    disabled
                                                    hidden
                                                >
                                                    Wybierz opcję
                                                </option>
                                                <option value="1">
                                                    Wybory Prezydenckie
                                                </option>
                                                <option value="2">
                                                    Posiedzenie sejmu
                                                </option>
                                            </Field>
                                            <ErrorMessage
                                                name="VotingProcedureType"
                                                component="div"
                                                className="error-message"
                                            />
                                        </div>
                                        <div className="VotingProcedureTitle">
                                            <label htmlFor="VotingProcedureTitle">
                                                Tytuł:
                                            </label>
                                            <Field
                                                type="text"
                                                name="VotingProcedureTitle"
                                                className="input-text"
                                            />
                                            <ErrorMessage
                                                name="VotingProcedureTitle"
                                                component="div"
                                                className="error-message"
                                            />
                                        </div>
                                        <div className="VotingProcedureDescription">
                                            <label htmlFor="VotingProcedureDescription">
                                                Opis:
                                            </label>
                                            <Field
                                                name="VotingProcedureDescription"
                                                className="input-text textarea"
                                                as="textarea"
                                            />
                                            <ErrorMessage
                                                name="VotingProcedureDescription"
                                                component="div"
                                                className="error-message"
                                            />
                                        </div>
                                        <div className="VotingProcedureMgmtPerson">
                                            <label htmlFor="VotingProcedureMgmtPerson">
                                                Osoba zarządzająca:
                                            </label>
                                            <Field
                                                type="text"
                                                name="VotingProcedureMgmtPerson"
                                                className="input-text"
                                                as="select"
                                            >
                                                <option
                                                    value="0"
                                                    disabled
                                                    hidden
                                                >
                                                    Wybierz opcję
                                                </option>
                                                {managePeople &&
                                                managePeople.length > 0
                                                    ? managePeople?.map(
                                                          (user) => (
                                                              <option
                                                                  value={
                                                                      user.id
                                                                  }
                                                                  key={user.id}
                                                              >
                                                                  {user.name}{' '}
                                                                  {user.surname}
                                                              </option>
                                                          )
                                                      )
                                                    : null}
                                            </Field>
                                            <ErrorMessage
                                                name="VotingProcedureMgmtPerson"
                                                component="div"
                                                className="error-message"
                                            />
                                        </div>

                                        {errorMessage && (
                                            <div className="error-message">
                                                {errorMessage}
                                            </div>
                                        )}
                                        <div className="createVotingProcedure-buttons-div">
                                            <Button
                                                text="Wstecz"
                                                className="btn1 registerButton"
                                                onClick={() => Navigate(-1)}
                                                fontWeight={100}
                                            />
                                            <Button
                                                type="submit"
                                                text={
                                                    idUpdate == 0
                                                        ? 'Stwórz'
                                                        : 'Zapisz'
                                                }
                                                className="btn1 submitButton"
                                                fontWeight={100}
                                            />
                                        </div>
                                    </div>
                                </Form>
                            </div>
                        );
                    }}
                </Formik>
            )}
        </div>
    );
};

export default CreateVotingProcedure;
