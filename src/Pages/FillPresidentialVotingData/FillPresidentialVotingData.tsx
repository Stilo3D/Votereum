/* eslint-disable no-prototype-builtins */
import Button from '../../Components/Button/Button';
import { useEffect, useState } from 'react';
import { ErrorMessage, Field, FieldProps, Form, Formik } from 'formik';
import * as Yup from 'yup';
import './FillPresidentialVotingData.css';
import usePutData from '../../Hooks/usePutData';
import { useNavigate, useParams } from 'react-router-dom';
import { useSnackbar } from '../../Hooks/useSnackbar';
import useVotings from '../../Hooks/useVotings';
import { IVotingData } from '../../Models/responses/IVotingData';
import { IFillPresidentialVotingData } from '../../Models/IFillPresidentialVotingData';
import DatePicker, { registerLocale } from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import pl from 'date-fns/locale/pl'; //format
import { IUpdateVotingProcedure } from '../../Models/requests/IUpdateVotingProcedure';
import { PATHS } from '../../utils/consts';
import { utcToZonedTime } from 'date-fns-tz';
import Loader from '../../Hooks/Loader';
import { IServerResponse } from '../../Models/IServerResponse';
registerLocale('pl', pl);

const validationSchema = Yup.object().shape({
    Title: Yup.string()
        .min(3, 'Tytuł powinien zawierać przynajmniej trzy litery')
        .required('Pole wymagane'),
    Description: Yup.string()
        .min(10, 'Opis powinien być dłuższy')
        .required('Pole wymagane'),
    StartDate: Yup.date().required('Pole wymagane'),
    EndDate: Yup.date()
        .required('Pole wymagane')
        .when(['StartDate'], (StartDate, schema) => {
            return StartDate instanceof Date
                ? schema.min(
                      StartDate,
                      'Czas zamknięcia musi być później niż czas startu'
                  )
                : schema;
        }),
});

interface localFormProps {
    form: unknown;
    field: unknown;
}
type actionsType = 'open' | 'close';

const FillPresidentialVotingData = () => {
    const Navigate = useNavigate();
    const showSnackbar = useSnackbar();
    const { updateVotingProcedureAsManager } = usePutData();
    const { getVoting, openVoting, closeVoting } = useVotings();
    const [errorMessage, setErrorMessage] = useState('');
    const [getVotingId, setVotingId] = useState<number>();
    const [voting, setVoting] = useState<IVotingData>();
    const [fieldsDisabled, setFieldsDisabled] = useState<boolean>();
    const [startDate, setStartDate] = useState<Date | null>();
    const [endDate, setEndDate] = useState<Date | null>();
    const [openable, setOpenable] = useState<boolean>(false);
    const [closable, setClosable] = useState<boolean>(false);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const params = useParams<{
        votingProcedureId: string;
    }>();
    const [initialValues, setInitialValues] =
        useState<IFillPresidentialVotingData>({
            Title: '',
            Description: '',
            StartDate: null,
            EndDate: null,
        });

    useEffect(() => {
        const getPresidentialVoting = async () => {
            if (getVotingId !== undefined) {
                const response = await getVoting(1, getVotingId);
                if (response.succeed) {
                    const data = JSON.stringify(response.data);
                    const votingsData = JSON.parse(data);
                    const voting: IVotingData = votingsData;

                    setVoting(voting);
                    setInitialValues({
                        Title: voting?.name,
                        Description: voting?.description,
                        EndDate: voting?.endDate,
                        StartDate: voting?.startDate,
                    });
                    voting?.hasOwnProperty('startDate')
                        ? setStartDate(new Date(voting?.startDate))
                        : null;
                    voting?.hasOwnProperty('endDate')
                        ? setEndDate(new Date(voting?.endDate))
                        : null;

                    if (voting?.endDate && voting?.startDate)
                        voting?.statusId == 1
                            ? setOpenable(true)
                            : voting?.statusId == 2
                            ? setClosable(true)
                            : voting?.statusId == 3
                            ? setFieldsDisabled(true)
                            : null;
                }
            }
        };
        if (params.votingProcedureId != undefined)
            setVotingId(parseInt(params.votingProcedureId));

        getPresidentialVoting();
    }, [getVotingId]);

    const handleSubmit = async (values: IFillPresidentialVotingData) => {
        const fullValuesData: IUpdateVotingProcedure = {
            ...values,
            StartDate: utcToZonedTime(
                values.StartDate || new Date(), //convert time to valid timezone
                'Europe/Riga'
            ),
            EndDate: utcToZonedTime(
                values.EndDate || new Date(),
                'Europe/Riga'
            ),
            VotingId: getVotingId,
        };
        const response = await updateVotingProcedureAsManager(fullValuesData);

        handleResponseResult(response);
    };

    const handleAction = async (action: actionsType) => {
        setIsLoading(true);
        let response: IServerResponse<unknown>;
        const actionHandler = {
            open: async () => {
                response = await openVoting(getVotingId);
                handleResponseResult(response);
            },
            close: async () => {
                response = await closeVoting(getVotingId);
                handleResponseResult(response);
            },
        };

        actionHandler[action]();
    };

    const handleResponseResult = (response: IServerResponse<unknown>) => {
        if (response.succeed) {
            Navigate(PATHS.DisplayManagerVotingsList);
            showSnackbar(response.message || '', 'success');
        } else
            showSnackbar(
                response.message || 'Wystąpił nieoczekiwany błąd',
                'error'
            );
        if (response.message) setErrorMessage(response.message);
        setIsLoading(false);
    };

    return (
        <div>
            {isLoading ? (
                <Loader
                    message={'Proszę czekać, trwa zmiana statusu głosowania'}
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
                                        {fieldsDisabled
                                            ? 'Głosowanie prezydenckie ' +
                                              endDate?.getFullYear()
                                            : 'Uzupełnij głosowanie prezydenckie'}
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
                                                disabled={fieldsDisabled}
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
                                                disabled={fieldsDisabled}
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
                                                }: FieldProps<localFormProps>) => {
                                                    const { setFieldValue } =
                                                        form;
                                                    return (
                                                        <DatePicker
                                                            className="input-text"
                                                            locale={pl}
                                                            id="dateTime"
                                                            name="pickStartDate"
                                                            disabled={
                                                                fieldsDisabled
                                                            }
                                                            onChange={(
                                                                val: Date
                                                            ) => {
                                                                setStartDate(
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
                                                }: FieldProps<localFormProps>) => {
                                                    const { setFieldValue } =
                                                        form;
                                                    return (
                                                        <DatePicker
                                                            className="input-text"
                                                            locale={pl}
                                                            id="dateTime"
                                                            name="pickEndDate"
                                                            disabled={
                                                                fieldsDisabled
                                                            }
                                                            onChange={(
                                                                val: Date
                                                            ) => {
                                                                setEndDate(val);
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
                                            {fieldsDisabled && (
                                                <Button
                                                    text="Wyniki"
                                                    className="btn1 submitButton"
                                                    onClick={() =>
                                                        Navigate(
                                                            PATHS.DisplayVotingResults +
                                                                voting?.id
                                                        )
                                                    }
                                                    fontWeight={100}
                                                />
                                            )}
                                            {openable == true && (
                                                <Button
                                                    onClick={() =>
                                                        handleAction('open')
                                                    }
                                                    text={'Rozpocznij'}
                                                    className="btn1 submitButton"
                                                    fontWeight={100}
                                                />
                                            )}
                                            {closable == true && (
                                                <Button
                                                    onClick={() =>
                                                        handleAction('close')
                                                    }
                                                    text={'Zakończ'}
                                                    className="btn1 submitButton"
                                                    fontWeight={100}
                                                />
                                            )}
                                            {voting?.statusId != 3 &&
                                                voting != null && (
                                                    <Button
                                                        type="submit"
                                                        text={'Zapisz'}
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

export default FillPresidentialVotingData;
