import { useNavigate } from "react-router-dom";
import Button from "../../Components/Button/Button";
import { LoginState } from "../../Models/LoginState";
import './Login.css'
import { useState } from "react";
import useAuth from "../../Hooks/useAuth";
import { PATHS } from "../../utils/consts";
const Regex = RegExp(
  /^\s?[A-Z0–9]+[A-Z0–9._+-]{0,}@[A-Z0–9._+-]+\.[A-Z0–9]{2,4}\s?$/i
);
const Login = () => {
  const form = "loginForm";
  const initialState: LoginState = {
    email: "",
    password: "",
    errors: {
      email: "",
      password: "",
    },
  };
  const { Login } = useAuth();
  const [state, setState] = useState(initialState);
  const navigate = useNavigate();

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleChange = (event: any) => {
    event.preventDefault();
    const { name, value } = event.target;
    const errors = { ...state.errors };

    switch (name) {
      case "email":
        errors.email = Regex.test(value) ? "" : "Email jest nieprawidłowy!";
        break;
      case "password":
        errors.password =
          value.length < 8 ? "Hasło musi mieć długość minimum 8 znaków!" : "";
        break;
      default:
        break;
    }
    setState({ ...state, errors, [name]: value });
  };
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleSubmit = async (event: any) => {
    event.preventDefault();
    let validity = true;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    Object.values(state.errors).forEach((val: any) =>
      val.length > 0 ? (validity = false) : null
    );
    if (validity) {
      const { email, password } = state;
      const response = await Login({ email, password });

      if (response.errorMessage) {
        errors.password = response.errorMessage;
        setState({ ...state, errors });
      }
      //window.location.reload();
    }
  };

  const { errors } = state;
  return (
    <div className="login-container">
      <br />
      <h1>Zaloguj się</h1>
      <br />
      <form onSubmit={handleSubmit} id={form}>
        <div className="email">
          <label htmlFor="email">Email:</label>
          <input type="email" name="email" onChange={handleChange} />
          {errors.email.length > 0 && (
            <span style={{ color: "red" }}>{errors.email}</span>
          )}
        </div>
        <div className="password">
          <label htmlFor="password">Hasło:</label>
          <input type="password" name="password" onChange={handleChange} />
          {errors.password.length > 0 && (
            <span style={{ color: "red" }}>{errors.password}</span>
          )}
        </div>
        <Button text="Zaloguj się" form={form} className="submitButton" />
      </form>
    </div>
  );
};

export default Login;
