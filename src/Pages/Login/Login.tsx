import Button from '../../Components/Button/Button';
import { LoginState } from '../../Models/LoginState';
import './Login.css';
import { ChangeEvent, FormEvent, useState } from 'react';
import useAuth from '../../Hooks/useAuth';
import { PATHS } from '../../utils/consts';
//import { Regex } from '../../Models/Regex';

const Login = () => {
    const form = 'loginForm';
    const initialState: LoginState = {
        Pesel: '',
        Password: '',
        errors: {
            Pesel: '',
            Password: '',
        },
    };
    const { Login } = useAuth();
    const [state, setState] = useState(initialState);
    const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
        event.preventDefault();
        const { name, value } = event.target;
        const errors = { ...state.errors };

        switch (name) {
            // case 'Pesel':
            // errors.Pesel = Regex.test(value)
            //     ? ''
            //     : 'Pesel jest nieprawidłowy!';
            // break;
            case 'Password':
                errors.Password =
                    value.length < 8
                        ? 'Hasło musi mieć długość minimum 8 znaków!'
                        : '';
                break;
            default:
                break;
        }
        setState({ ...state, errors, [name]: value });
    };
    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        let validity = true;
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        Object.values(state.errors).forEach((val: any) =>
            val.length > 0 ? (validity = false) : null
        );
        if (validity) {
            const response = await Login(state);

            if (response.errorMessage) {
                errors.Password = response.errorMessage;
                setState({ ...state, errors });
            }
            //window.location.reload();
        }
    };

    const { errors } = state;
    return (
        <div className="login-container">
            <h1>Logowanie</h1>
            <form onSubmit={handleSubmit} id={form}>
                <div className="input-div">
                    <div className="Pesel">
                        <label htmlFor="Pesel">PESEL:</label>
                        <input
                            type="text"
                            name="Pesel"
                            onChange={handleChange}
                        />
                        {errors.Pesel.length > 0 && (
                            <span style={{ color: 'red' }}>{errors.Pesel}</span>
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
                            <span style={{ color: 'red' }}>
                                {errors.Password}
                            </span>
                        )}
                    </div>
                </div>
                <div className="buttons-div">
                    <Button
                        text="Zarejestruj się"
                        className="btn registerButton"
                        link={PATHS.Register}
                    />
                    <Button
                        text="Zaloguj się"
                        form={form}
                        className="btn submitButton"
                    />
                </div>
                <a className="password-recovery" href={PATHS.RecoveryPassword}>
                    Zapomniałeś hasła?
                </a>
            </form>
        </div>
    );
};

export default Login;
