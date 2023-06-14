import Button from '../../Components/Button/Button';
import { LoginState } from '../../Models/LoginState';
import './Login.css';
import { ChangeEvent, FormEvent, useState } from 'react';
import useAuth from '../../Hooks/useAuth';
import { Regex } from '../../Models/Regex';

const Login = () => {
    const form = 'loginForm';
    const initialState: LoginState = {
        Email: '',
        Password: '',
        errors: {
            Email: '',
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
            <h1>Zaloguj się</h1>
            <form onSubmit={handleSubmit} id={form}>
                <div className="Email">
                    <label htmlFor="Email">Email:</label>
                    <input type="email" name="Email" onChange={handleChange} />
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
                <Button
                    text="Zaloguj się"
                    form={form}
                    className="submitButton"
                />
            </form>
        </div>
    );
};

export default Login;
