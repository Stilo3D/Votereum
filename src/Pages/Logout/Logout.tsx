import Cookies from "js-cookie";
import { LOCALSTORAGE, PATHS } from "../../utils/consts";

const Logout = () => {
  localStorage.removeItem(LOCALSTORAGE.accessToken);
  window.location.href = PATHS.Home;
  return <div></div>;
};
export default Logout;
