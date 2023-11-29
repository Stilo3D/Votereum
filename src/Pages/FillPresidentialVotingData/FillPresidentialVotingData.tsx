import Button from '../../Components/Button/Button';
import { useEffect, useState } from 'react';
import { ErrorMessage, Field, FieldProps, Form, Formik } from 'formik';
import * as Yup from 'yup';
import './FillPresidentialVotingData.css';
import putData from '../../Hooks/putData';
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

interface localFormProps {
    form: unknown;
    field: unknown;
}

const FillPresidentialVotingData = () => {
    const Navigate = useNavigate();
    const showSnackbar = useSnackbar();
    const { updateVotingProcedureAsManager } = putData();
    const { getVoting } = useVotings();
    const [errorMessage, setErrorMessage] = useState('');
    const [getParam, setParam] = useState<number>();
    const [startDate, setStartDate] = useState<Date>();
    const [endDate, setEndDate] = useState<Date>();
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
            if (getParam !== undefined) {
                const response = await getVoting(1, getParam);
                if (response.succeed) {
                    const data = JSON.stringify(response.data);
                    const votingsData = JSON.parse(data);
                    const voting: IVotingData = votingsData;

                    setInitialValues({
                        Title: voting?.name,
                        Description: voting?.description,
                        EndDate: voting?.endDate,
                        StartDate: voting?.startDate,
                    });
                    setStartDate(new Date(voting?.startDate));
                    setEndDate(new Date(voting?.endDate));
                }
            }
        };
        if (params.votingProcedureId != undefined)
            setParam(parseInt(params.votingProcedureId));

        getPresidentialVoting();
    }, [getParam]);

    const handleSubmit = async (values: IFillPresidentialVotingData) => {
        const fullValuesData: IUpdateVotingProcedure = {
            ...values,
            VotingId: getParam,
        };
        const response = await updateVotingProcedureAsManager(fullValuesData);
        if (response.succeed) {
            Navigate(PATHS.DisplayManagerVotingsList);
            showSnackbar(response.message || '', 'success');
        } else
            showSnackbar(
                response.errorMessage || 'Wystąpił nieoczekiwany błąd',
                'error'
            );

        if (response.errorMessage) setErrorMessage(response.errorMessage);
    };

    return (
        <div>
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
                                            }: FieldProps<localFormProps>) => {
                                                const { setFieldValue } = form;
                                                return (
                                                    <DatePicker
                                                        className="input-text"
                                                        locale={pl}
                                                        id="dateTime"
                                                        name="pickStartDate"
                                                        onChange={(
                                                            val: Date
                                                        ) => {
                                                            setStartDate(val);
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
                                                const { setFieldValue } = form;
                                                return (
                                                    <DatePicker
                                                        className="input-text"
                                                        locale={pl}
                                                        id="dateTime"
                                                        name="pickEndDate"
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
                                        <Button
                                            type="submit"
                                            text={'Zapisz'}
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
        </div>
    );
};

export default FillPresidentialVotingData;
