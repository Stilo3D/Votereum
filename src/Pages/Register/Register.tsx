import { ChangeEvent, FormEvent, useState } from 'react';
import Button from '../../Components/Button/Button';
import useAuth from '../../Hooks/useAuth';
import { RegisterState } from '../../Models/RegisterState';
import { PATHS } from '../../utils/consts';
import './Register.css';
import { Regex } from '../../Models/Regex';

export const Register = () => {
    const form = 'registerForm';
    const initialState: RegisterState = {
        Pesel: '',
        Name: '',
        Surname: '',
        Email: '',
        Password: '',
        RePassword: '',
        IDCardNumber: '',
        errors: {
            Pesel: '',
            Name: '',
            Surname: '',
            Email: '',
            Password: '',
            RePassword: '',
            IDCardNumber: '',
        },
    };
    const { Register } = useAuth();
    const [state, setState] = useState(initialState);

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
        event.preventDefault();
        const { name, value } = event.target;
        const errors = { ...state.errors };

        switch (name) {
            case 'Pesel':
                errors.Pesel = '';
                break;
            case 'Name':
                errors.Name =
                    value.length < 3 ? 'Imie musi mieć minimum 3 znaki!' : '';
                break;
            case 'Surname':
                errors.Surname =
                    value.length < 3
                        ? 'Nazwisko musi mieć minimum 3 znaki!'
                        : '';
                break;
            case 'Email':
                errors.Email = Regex.test(value)
                    ? ''
                    : 'Email jest nieprawidłowy!';
                break;
            case 'Password':
                errors.Password =
                    value.length < 8
                        ? 'Hasło musi mieć długość minimum 8 znaków!'
                        : '';
                break;
            case 'RePassword':
                errors.RePassword =
                    value.length < 8
                        ? 'Hasło musi mieć długość minimum 8 znaków!'
                        : '';
                break;
            case 'IDCardNr':
                errors.IDCardNumber = '';
                break;
            default:
                break;
        }
        setState({ ...state, errors, [name]: value });
    };

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        let validity = true;

        Object.values(state.errors).forEach((val) =>
            val.length > 0 ? (validity = false) : null
        );
        if (validity) {
            const response = await Register(state);
            if (response.errorMessage) {
                errors.RePassword = response.errorMessage;
                setState({ ...state, errors });
            }
        }
    };

    const { errors } = state;
    return (
        <div className="register-container">
            <h1>Zarejestruj się</h1>
            <form onSubmit={handleSubmit} id={form}>
                <div className="Pesel">
                    <label htmlFor="Pesel">Pesel:</label>
                    <input type="text" name="Pesel" onChange={handleChange} />
                    {errors.Pesel.length > 0 && (
                        <span style={{ color: 'red' }}>{errors.Pesel}</span>
                    )}
                </div>
                <div className="Name">
                    <label htmlFor="name">Imię:</label>
                    <input type="text" name="Name" onChange={handleChange} />
                    {errors.Name.length > 0 && (
                        <span style={{ color: 'red' }}>{errors.Name}</span>
                    )}
                </div>
                <div className="Surname">
                    <label htmlFor="Surname">Nazwisko:</label>
                    <input type="text" name="Surname" onChange={handleChange} />
                    {errors.Surname.length > 0 && (
                        <span style={{ color: 'red' }}>{errors.Surname}</span>
                    )}
                </div>
                <div className="Email">
                    <label htmlFor="Email">Adres Email:</label>
                    <input type="Email" name="Email" onChange={handleChange} />
                    {errors.Email.length > 0 && (
                        <span style={{ color: 'red' }}>{errors.Email}</span>
                    )}
                </div>
                <div className="Password">
                    <label htmlFor="Password">Hasło:</label>
                    <input
                        type="password"
                        name="Password"
                        onChange={handleChange}
                    />
                    {errors.Password.length > 0 && (
                        <span style={{ color: 'red' }}>{errors.Password}</span>
                    )}
                </div>
                <div className="RePassword">
                    <label htmlFor="RePassword">Powtórz hasło:</label>
                    <input
                        type="password"
                        name="RePassword"
                        onChange={handleChange}
                    />
                    {errors.RePassword.length > 0 && (
                        <span style={{ color: 'red' }}>
                            {errors.RePassword}
                        </span>
                    )}
                </div>
                <div className="IDCardNumber">
                    <label htmlFor="IDCardNumber">
                        Numer dowodu osobistego:
                    </label>
                    <input
                        type="text"
                        name="IDCardNumber"
                        onChange={handleChange}
                    />
                    {errors.IDCardNumber.length > 0 && (
                        <span style={{ color: 'red' }}>
                            {errors.IDCardNumber}
                        </span>
                    )}
                </div>
                <Button text="Zarejestruj się" form={form} className="Button" />
            </form>

            <a className="login-text">Masz już konto?</a>
            <Button link={PATHS.Login} text="Zaloguj się" className="Button" />
        </div>
    );
};
export default Register;
