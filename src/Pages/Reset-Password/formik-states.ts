import * as Yup from 'yup';
export interface ValidState {
    Pesel: string;
    IDCardNumber: string;
}

export interface ChangeState {
    Password: string;
    RePassword: string;
    UserId: number;
}

const validationSchemaValid = Yup.object().shape({
    Pesel: Yup.string().required('Pole wymagane'),
    IDCardNumber: Yup.string().required('Pole wymagane'),
});
const validationSchemaChange = Yup.object().shape({});

const initialValuesValid: ValidState = {
    Pesel: '',
    IDCardNumber: '',
};

const initialValuesChange: ChangeState = {
    Password: '',
    RePassword: '',
    UserId: 0,
};
export {
    validationSchemaValid,
    validationSchemaChange,
    initialValuesValid,
    initialValuesChange,
};
