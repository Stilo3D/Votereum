import { PATHS } from "../../utils/consts";

const Logout = () => {
    console.log(localStorage)
    localStorage.clear();
    console.log(localStorage)
    //window.location.reload();
    window.location.href = PATHS.Home;

    return(
        <div>

        </div>
    );
}
export default Logout;