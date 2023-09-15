import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import reportWebVitals from "./reportWebVitals";
import Home from "./Pages/Home/Home";
import { PATHS } from "./utils/consts";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import NavBar from "./Components/NavBar/NavBar";
import Logout from "./Pages/Logout/Logout";
import Login from "./Pages/Login/Login";
import Register from "./Pages/Register/Register";
import CreateVoting from "./Pages/CreateVoting/CreateVoting";
import ChangeRoles from "./Pages/ChangeRoles/ChangeRoles";

const root = ReactDOM.createRoot(
  document.getElementById("root") as HTMLElement
);
root.render(
  <React.StrictMode>
    <Router>
      <NavBar />
      <App />
      <Routes>
        <Route path={PATHS.Home} element={<Home />} />
        <Route path={PATHS.Login} element={<Login />} />
        <Route path={PATHS.Register} element={<Register />} />
        <Route path={PATHS.Logout} element={<Logout />} />
        <Route path={PATHS.CreateVoting} element={<CreateVoting />} />
        <Route path={PATHS.ChangeRoles} element={<ChangeRoles/>}/>
      </Routes>
    </Router>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
