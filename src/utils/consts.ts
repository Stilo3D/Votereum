const url = window.location;
export const API_URL =
  url.port !== ""
    ? `${url.protocol}//${url.hostname}:5001/api`
    : `${url.origin}/api`;

export const TITLE = "VOTEREUM";

export const PATHS = {
  Home: "/",
  About: "/about",
  General: "/general",
  Votes: "/votes",
  Login: "/login",
  Logout: "/logout",
};

export const ENDPOINTS={
  Login: "/Users"
}

export const LOCAL_STORAGE = {
  registered: 'registered',
  loggedIn: 'loggedIn',
};
