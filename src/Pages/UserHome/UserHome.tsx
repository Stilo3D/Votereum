import Button from '../../Components/Button/Button';
import { PATHS } from '../../utils/consts';
import './Home.css';

const UserHome = () => {
    return (
        <div className="container">
            <img />
            <div></div>
            <div className="button-container">
                <Button
                    text="Konfiguruj"
                    link={PATHS.Account}
                    className="btn"
                />
            </div>
        </div>
    );
};

export default UserHome;
