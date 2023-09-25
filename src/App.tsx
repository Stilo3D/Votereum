import React, { useContext, useEffect, useState } from "react";
import "./App.css";
import Snackbar from "@mui/material/Snackbar";
import Stack from "@mui/material/Stack";
import MuiAlert, { AlertProps } from "@mui/material/Alert";
import { LOCALSTORAGE } from "./utils/consts";
import jwtDecode from "jwt-decode";
import { UserContext } from "./providers/usercontext";

const Alert = React.forwardRef<HTMLDivElement, AlertProps>(function Alert(
  props,
  ref
) {
  return <MuiAlert elevation={6} ref={ref} variant="filled" {...props} />;
});
function App() {
  const { login: loginContext, setRole } = useContext(UserContext);
  const [open, setOpen] = useState(false);
  const handleClose = (
    event?: React.SyntheticEvent | Event,
    reason?: string
  ) => {
    if (reason === "clickaway") {
      return;
    }

    setOpen(false);
  };

  useEffect(() => {
    const token = localStorage.getItem(LOCALSTORAGE.accessToken);
    if (token) {
      loginContext();
      const decodedToken: any = jwtDecode(token);
      setRole(decodedToken.role);
    }
  }, []);

  return (
    <div className="App">
      <Stack spacing={2} sx={{ width: "100%" }}>
        <Snackbar
          anchorOrigin={{ vertical: "top", horizontal: "center" }}
          open={open}
          autoHideDuration={6000}
          onClose={handleClose}
        >
          <Alert
            onClose={handleClose}
            severity="success"
            sx={{ width: "100%" }}
          >
            Zarejestrowano pomyślnie
          </Alert>
        </Snackbar>
      </Stack>
    </div>
  );
}

export default App;
