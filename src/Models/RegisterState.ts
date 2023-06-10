export interface RegisterState {
  pesel: string;
  name: string;
  surname: string;
  email: string;
  password: string;
  confPassword: string;
  IDCardNr: string;
  errors: {
    pesel: string;
    name: string;
    surname: string;
    email: string;
    password: string;
    confPassword: string;
    IDCardNr: string;
  };
}
