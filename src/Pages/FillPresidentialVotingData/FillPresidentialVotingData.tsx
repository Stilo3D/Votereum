/* eslint-disable no-unused-vars */
/* eslint-disable react/prop-types */
import Button from '../../Components/Button/Button';
import { SetStateAction, useEffect, useState } from 'react';
import { ErrorMessage, Field, FieldProps, Form, Formik } from 'formik';
import * as Yup from 'yup';
import { PATHS } from '../../utils/consts';
import './FillPresidentialVotingData.css';
import putData from '../../Hooks/putData';
import useData from '../../Hooks/useData';
import { IUsersPartData } from '../../Models/responses/IUsersPartData';
import { useNavigate, useParams } from 'react-router-dom';
import Loader from '../../Hooks/Loader';
import { useSnackbar } from '../../Hooks/useSnackbar';
import useStore from '../../Zustand/useStore';
import useVotings from '../../Hooks/useVotings';
import { IVotingData } from '../../Models/responses/IVotingData';
import { IFillPresidentialVotingData } from '../../Models/IFillPresidentialVotingData';

import DatePicker, { registerLocale } from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import pl from 'date-fns/locale/pl'; // the locale you want
registerLocale('pl', pl);

const validationSchema = Yup.object().shape({
    Title: Yup.string()
        .min(3, 'Tytuł powinien zawierać przynajmniej trzy litery')
        .required('Pole wymagane'),
    Description: Yup.string()
        .min(10, 'Opis powinien być dłuższy')
        .required('Pole wymagane'),
    StartDate: Yup.date().required('Pole wymagane'),
    EndDate: Yup.date().required('Pole wymagane'),
});
interface formProps {
    form: unknown;
    field: unknown;
}
const FillPresidentialVotingData = () => {
    const Navigate = useNavigate();
    const showSnackbar = useSnackbar();
    //const { fillPresidentialVoting, updatePresidentialVoting } = putData();
    const { getManagementPeople } = useData();
    const { getVoting } = useVotings();
    const { isLoading, setIsLoading, setVote } = useStore();
    const [managePeople, setManagePeople] = useState<IUsersPartData[]>([]);
    const [errorMessage, setErrorMessage] = useState('');
    const [idUpdate, setIdUpdate] = useState(0);
    const params = useParams<{ PresidentialVotingId: string }>();
    const [initialValues, setInitialValues] =
        useState<IFillPresidentialVotingData>({
            Title: '',
            Description: '',
            StartDate: null,
            EndDate: null,
        });
    useEffect(() => {
        const getOnePresidentialVoting = async () => {
            if (
                params.PresidentialVotingId != null &&
                params.PresidentialVotingId != undefined
            ) {
                const response = await getVoting(
                    1,
                    parseInt(params.PresidentialVotingId)
                );
                if (response.succeed) {
                    const data = JSON.stringify(response.data);
                    const votesData = JSON.parse(data);
                    const vote: IVotingData = votesData;
                    if (vote) {
                        setInitialValues({
                            Title: vote?.name,
                            Description: vote?.description,
                            EndDate: vote?.endDate,
                            StartDate: vote?.startDate,
                        });
                    }
                    setVote(vote);
                }
            }
        };
        if (
            params.PresidentialVotingId != null &&
            params.PresidentialVotingId != undefined
        ) {
            setIdUpdate(parseInt(params.PresidentialVotingId));
            getOnePresidentialVoting();
        } else {
            setIdUpdate(0);
        }
    }, []);

    const [startDate, setStartDate] = useState<Date>();
    const [endDate, setEndDate] = useState<Date>();

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const handleEndDateChange = (date: Date) => {
        setEndDate(date);
    };
    const handleStartDateChange = (date: Date) => {
        setStartDate(date);
    };

    const handleSubmit = async (values: IFillPresidentialVotingData) => {
        console.log(values);
        // setIsLoading(true);
        // let response;
        // if (idUpdate == 0) {
        //     response = await fillPresidentialVoting(values);
        // } else {
        //     values.IdUpdate = idUpdate;
        //     response = await updatePresidentialVoting(values);
        // }
        // if (response.succeed) {
        //     Navigate(PATHS.Votes);
        //     showSnackbar(response.message || '', 'success');
        // } else {
        //     showSnackbar(
        //         response.errorMessage || 'Wystąpił nieoczekiwany błąd',
        //         'error'
        //     );
        // }
        // if (response.errorMessage) {
        //     setErrorMessage(response.errorMessage);
        // }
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
                    onSubmit={(values: IFillPresidentialVotingData) =>
                        handleSubmit(values)
                    }
                    enableReinitialize
                >
                    {() => {
                        return (
                            <div className="form-container">
                                <Form>
                                    <h1 className="fillPresidentialVoting-header">
                                        {'Uzupełnij procedurę głosowania'}
                                    </h1>
                                    <div className="input-div">
                                        <div>
                                            <label htmlFor="PresidentialVotingTitle">
                                                Tytuł:
                                            </label>
                                            <Field
                                                type="text"
                                                name="Title"
                                                className="input-text"
                                            />
                                            <ErrorMessage
                                                name="Title"
                                                component="div"
                                                className="error-message"
                                            />
                                        </div>
                                        <div>
                                            <label htmlFor="PresidentialVotingDescription">
                                                Opis:
                                            </label>
                                            <Field
                                                name="Description"
                                                className="input-text textarea"
                                                as="textarea"
                                            />
                                            <ErrorMessage
                                                name="Description"
                                                component="div"
                                                className="error-message"
                                            />
                                        </div>
                                        <div>
                                            <label htmlFor="PresidentialVotingStartDate">
                                                Czas otwarcia:
                                            </label>
                                            <Field
                                                name="StartDate"
                                                className="input-text textarea"
                                            >
                                                {({
                                                    form,
                                                    field,
                                                }: FieldProps<formProps>) => {
                                                    const { setFieldValue } =
                                                        form;
                                                    return (
                                                        <DatePicker
                                                            className="input-text"
                                                            locale={pl}
                                                            id="dateTime"
                                                            name="pickStartDate"
                                                            onChange={(
                                                                val: Date
                                                            ) => {
                                                                handleStartDateChange(
                                                                    val
                                                                );
                                                                setFieldValue(
                                                                    field.name,
                                                                    val
                                                                );
                                                            }}
                                                            onBlur={() =>
                                                                form.setFieldTouched(
                                                                    field.name
                                                                )
                                                            }
                                                            selected={startDate}
                                                            showTimeSelect
                                                            timeCaption="Czas"
                                                            dateFormat="Pp"
                                                        />
                                                    );
                                                }}
                                            </Field>

                                            <ErrorMessage
                                                name="StartDate"
                                                component="div"
                                                className="error-message"
                                            />
                                        </div>
                                        <div>
                                            <label htmlFor="PresidentialVotingEndDate">
                                                Czas zamknięcia:
                                            </label>
                                            <Field
                                                name="EndDate"
                                                className="input-text textarea"
                                                as="textarea"
                                            >
                                                {({
                                                    form,
                                                    field,
                                                }: FieldProps<formProps>) => {
                                                    const { setFieldValue } =
                                                        form;
                                                    return (
                                                        <DatePicker
                                                            className="input-text"
                                                            locale={pl}
                                                            id="dateTime"
                                                            name="pickEndDate"
                                                            onChange={(
                                                                val: Date
                                                            ) => {
                                                                handleEndDateChange(
                                                                    val
                                                                );
                                                                setFieldValue(
                                                                    field.name,
                                                                    val
                                                                );
                                                            }}
                                                            onBlur={() =>
                                                                form.setFieldTouched(
                                                                    field.name
                                                                )
                                                            }
                                                            selected={endDate}
                                                            showTimeSelect
                                                            timeCaption="Czas"
                                                            dateFormat="Pp"
                                                        />
                                                    );
                                                }}
                                            </Field>
                                            <ErrorMessage
                                                name="EndDate"
                                                component="div"
                                                className="error-message"
                                            />
                                        </div>
                                        {errorMessage && (
                                            <div className="error-message">
                                                {errorMessage}
                                            </div>
                                        )}
                                        <div className="fillPresidentialVoting-buttons-div">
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

export default FillPresidentialVotingData;
