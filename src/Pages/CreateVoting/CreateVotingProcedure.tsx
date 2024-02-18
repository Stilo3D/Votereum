import Button from '../../Components/Button/Button';
import { useEffect, useState } from 'react';
import { ErrorMessage, Field, Form, Formik } from 'formik';
import * as Yup from 'yup';
import { PATHS } from '../../utils/consts';
import './CreateVotingProcedure.css';
import { CreateVotingProcedureState } from '../../Models/CreateVotingProcedureState';
import usePutData from '../../Hooks/usePutData';
import useData from '../../Hooks/useData';
import { useNavigate, useParams } from 'react-router-dom';
import Loader from '../../Hooks/Loader';
import { useSnackbar } from '../../Hooks/useSnackbar';
import useStore from '../../Zustand/useStore';
import useVotings from '../../Hooks/useVotings';
import { IVotingData } from '../../Models/responses/IVotingData';
import { IUsersData } from '../../Models/responses/IUsersData';

const validationSchema = Yup.object().shape({
    Type: Yup.string()
        .required('Pole wymagane')
        .oneOf(['2', '3', '1'], 'Typ wyborów musi zostać wybrany'),
    Title: Yup.string()
        .min(3, 'Tytuł powinien zawierać przynajmniej trzy litery')
        .required('Pole wymagane'),
    Description: Yup.string()
        .min(10, 'Opis powinien być dłuższy')
        .required('Pole wymagane'),
});
interface CreateVotingProps {
    typeId: number;
}
const CreateVotingProcedure: React.FC<CreateVotingProps> = ({
    typeId,
}: CreateVotingProps) => {
    const Navigate = useNavigate();
    const showSnackbar = useSnackbar();
    const {
        createVotingProcedure,
        updateVotingProcedure,
        updateSessionAsManager,
    } = usePutData();
    const { getManagementPeople } = useData();
    const { getVoting } = useVotings();
    const { user, isLoading, setIsLoading, setVote } = useStore();
    const [voting, setVoting] = useState<IVotingData>();
    const [managePeople, setManagePeople] = useState<IUsersData[]>([]);
    const [errorMessage, setErrorMessage] = useState('');
    const [disabledFields, setDisabledFields] = useState<boolean>(false);
    const [idUpdate, setIdUpdate] = useState(0);
    const params = useParams<{ votingProcedureId: string }>();
    const [initialValues, setInitialValues] = useState({
        Title: '',
        Type: typeId,
        Description: '',
        MgmtPerson: 0,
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
                    const votingsData = JSON.parse(data);
                    const voting: IVotingData = votingsData;

                    if (voting && voting.managerId)
                        setInitialValues({
                            Title: voting?.name,
                            Type: voting?.typeId,
                            Description: voting?.description,
                            MgmtPerson: voting?.managerId,
                        });
                    if (voting.statusId == 3 && voting.typeId == 1)
                        setDisabledFields(true);
                    else if (voting.statusId == 5 && voting.typeId == 2)
                        setDisabledFields(true);
                    setVote(voting);
                    setVoting(voting);
                }
            }
        };
        if (
            params.votingProcedureId != null &&
            params.votingProcedureId != undefined
        ) {
            setIdUpdate(parseInt(params.votingProcedureId));
            getOneVotingProcedure();
        } else setIdUpdate(0);
    }, []);

    const handleSubmit = async (values: CreateVotingProcedureState) => {
        setIsLoading(true);
        let response;
        if (user?.role == 'Manager')
            response = await updateSessionAsManager({
                updateId: idUpdate || -1,
                description: values.Description,
                managerId: user.id,
                name: values.Title,
            });
        else if (idUpdate == 0) {
            response = await createVotingProcedure(values);
        } else {
            values.IdUpdate = idUpdate;
            response = await updateVotingProcedure(values);
        }
        if (response.succeed) {
            user?.role == 'Manager'
                ? Navigate(PATHS.DisplayManagerVotingsList)
                : Navigate(PATHS.Votes);
            showSnackbar(response.message || '', 'success');
        } else {
            showSnackbar(
                response.message || 'Wystąpił nieoczekiwany błąd',
                'error'
            );
        }
        if (response.message) {
            setErrorMessage(response.message);
        }
        setIsLoading(false);
    };

    const openDashboard = () => {
        Navigate(PATHS.SessionDashboard + voting?.id);
    };

    useEffect(() => {
        const getManagePeople = async () => {
            const response = await getManagementPeople();
            if (response.succeed) {
                const data = JSON.stringify(response.data);
                const managePeopleData = JSON.parse(data);
                const users: IUsersData[] = managePeopleData.users;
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
                    onSubmit={(values: CreateVotingProcedureState) => {
                        handleSubmit(values);
                    }}
                    enableReinitialize
                >
                    {() => {
                        return (
                            <div className="form-container">
                                <Form>
                                    <h1 className="createVotingProcedure-header">
                                        {idUpdate == 0
                                            ? 'Stwórz procedurę głosowania'
                                            : disabledFields
                                            ? voting?.typeId == 2
                                                ? 'Historyczne posiedzenie'
                                                : 'Historyczne głosowanie'
                                            : 'Edytuj procedurę głosowania'}
                                    </h1>
                                    <div className="input-div">
                                        <div className="VotingProcedureType">
                                            <label htmlFor="VotingProcedureType">
                                                Typ:
                                            </label>
                                            <Field
                                                type="text"
                                                name="Type"
                                                className="input-text"
                                                as="select"
                                                disabled={idUpdate != 0}
                                            >
                                                <option
                                                    value={0}
                                                    disabled
                                                    hidden
                                                >
                                                    Wybierz opcję
                                                </option>
                                                <option value={1}>
                                                    Wybory Prezydenckie
                                                </option>
                                                <option value={2}>
                                                    Posiedzenie sejmu
                                                </option>
                                            </Field>
                                            <ErrorMessage
                                                name="Type"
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
                                                name="Title"
                                                className="input-text"
                                                disabled={disabledFields}
                                            />
                                            <ErrorMessage
                                                name="Title"
                                                component="div"
                                                className="error-message"
                                            />
                                        </div>
                                        <div className="VotingProcedureDescription">
                                            <label htmlFor="VotingProcedureDescription">
                                                Opis:
                                            </label>
                                            <Field
                                                name="Description"
                                                className="input-text textarea"
                                                as="textarea"
                                                disabled={disabledFields}
                                            />
                                            <ErrorMessage
                                                name="Description"
                                                component="div"
                                                className="error-message"
                                            />
                                        </div>
                                        {user?.role != 'Manager' && (
                                            <div className="VotingProcedureMgmtPerson">
                                                <label htmlFor="VotingProcedureMgmtPerson">
                                                    Osoba zarządzająca:
                                                </label>
                                                <Field
                                                    type="text"
                                                    name="MgmtPerson"
                                                    className="input-text"
                                                    as="select"
                                                    disabled={disabledFields}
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
                                                                      key={
                                                                          user.id
                                                                      }
                                                                  >
                                                                      {
                                                                          user.name
                                                                      }{' '}
                                                                      {
                                                                          user.surname
                                                                      }
                                                                      {' - '}{' '}
                                                                      {
                                                                          user.position
                                                                      }
                                                                  </option>
                                                              )
                                                          )
                                                        : null}
                                                </Field>
                                                <ErrorMessage
                                                    name="MgmtPerson"
                                                    component="div"
                                                    className="error-message"
                                                />
                                            </div>
                                        )}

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
                                            {!disabledFields && (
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
                                            )}

                                            {voting &&
                                                user?.role == 'Manager' && (
                                                    <Button
                                                        text={
                                                            voting.statusId != 5
                                                                ? 'Zarządzaj'
                                                                : 'Wyniki'
                                                        }
                                                        onClick={() =>
                                                            openDashboard()
                                                        }
                                                        className="btn1 submitButton"
                                                        fontWeight={100}
                                                    />
                                                )}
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
