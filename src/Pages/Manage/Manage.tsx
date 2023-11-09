import Button from '../../Components/Button/Button';
import { PATHS } from '../../utils/consts';
import './Manage.css';
const Manage = () => {
    return (
        <div className="manage-container">
            <div className="votes-title">
                <div className="header-container">
                    <div className="title-content">
                        <h2>Wybory/Posiedzenia</h2>
                        <p>
                            Sekcja, w której możesz tworzyć i edytować wybory na
                            prezydenta oraz sejmowe.
                        </p>
                    </div>
                </div>
                <div className="manage-buttons-container">
                    <Button
                        text="Głosowania"
                        link={PATHS.Votes}
                        className="btn list-button"
                    />
                </div>
            </div>
            <div className="user-title">
                <div className="header-container">
                    <div className="title-content">
                        <h2>Zarządzaj użytkownikami</h2>
                        <p>
                            Tutaj masz dostęp do aktualnej listy uprawnionych do
                            głosowania posłów ale również do zarządzania
                            wszystkimi użytkownikami w systemie.
                        </p>
                    </div>
                </div>
                <div className="manage-buttons-container">
                    <Button
                        text="Użytkownicy"
                        link={PATHS.UsersList}
                        className="btn list-button"
                    />
                </div>
            </div>
        </div>
    );
};

export default Manage;
